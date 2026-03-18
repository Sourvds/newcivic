import { z } from "zod";
import { getSocket } from "../config/socket.js";
import { statusTransitions, type ComplaintStatus } from "../constants/complaints.js";
import { Complaint } from "../models/Complaint.js";
import { AppError } from "../utils/errors.js";
import { analyzeComplaint } from "./aiService.js";
import { createAuditLog } from "./auditService.js";
import { getStoredImageUrl } from "./storageService.js";

const complaintInputSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  location: z.object({
    lat: z.coerce.number(),
    lng: z.coerce.number(),
    address: z.string().min(3)
  })
});

const statusUpdateSchema = z.object({
  status: z.enum(["Submitted", "Under Review", "Assigned", "In Progress", "Resolved", "Rejected"]),
  note: z.string().min(3).max(240)
});

export async function createComplaint(options: {
  payload: unknown;
  reporterId: string;
  reporterName: string;
  imageFile?: Express.Multer.File;
}) {
  const input = complaintInputSchema.parse(options.payload);

  const complaint = await Complaint.create({
    title: input.title,
    description: input.description,
    reporterId: options.reporterId,
    location: input.location,
    imageUrl: getStoredImageUrl(options.imageFile),
    timeline: [
      {
        status: "Submitted",
        note: "Complaint submitted by citizen",
        actorName: options.reporterName
      }
    ]
  });

  const analysis = await analyzeComplaint(
    `${input.title}. ${input.description}`,
    input.location.address,
    Boolean(options.imageFile)
  );

  complaint.category = analysis.category;
  complaint.severity = analysis.severity;
  complaint.department = analysis.department;
  complaint.predictedResolutionDays = analysis.predictedResolutionDays;
  complaint.analysisMeta = {
    confidence: analysis.confidence,
    modelVersion: analysis.modelVersion,
    source: analysis.modelVersion === "fallback-v1" ? "fallback" : "ai-service"
  };
  await complaint.save();

  await createAuditLog({
    actorId: options.reporterId,
    complaintId: complaint._id.toString(),
    action: "complaint.created",
    details: {
      category: complaint.category,
      severity: complaint.severity
    }
  });

  try {
    getSocket().emit("complaint:created", complaint.toJSON());
  } catch {
    // Socket server may not be initialized in tests.
  }

  return complaint;
}

export async function getCitizenComplaints(reporterId: string) {
  return Complaint.find({ reporterId }).sort({ createdAt: -1 }).lean();
}

export async function getComplaintById(id: string, requesterId: string, requesterRole: "citizen" | "admin") {
  const complaint = await Complaint.findById(id).populate("reporterId", "name email").lean();

  if (!complaint) {
    throw new AppError("Complaint not found", 404);
  }

  if (requesterRole === "citizen" && complaint.reporterId._id.toString() !== requesterId) {
    throw new AppError("Forbidden", 403);
  }

  return complaint;
}

export async function getPublicMapComplaints() {
  return Complaint.find({}, "title category severity status location createdAt").sort({ createdAt: -1 }).lean();
}

export async function getAdminComplaints(query: Record<string, string | undefined>) {
  const filters: Record<string, unknown> = {};

  if (query.status) filters.status = query.status;
  if (query.severity) filters.severity = query.severity;
  if (query.department) filters.department = query.department;
  if (query.category) filters.category = query.category;

  if (query.from || query.to) {
    filters.createdAt = {};
    if (query.from) {
      (filters.createdAt as Record<string, unknown>).$gte = new Date(query.from);
    }
    if (query.to) {
      (filters.createdAt as Record<string, unknown>).$lte = new Date(query.to);
    }
  }

  return Complaint.find(filters).populate("reporterId", "name email").sort({ createdAt: -1 }).lean();
}

export async function updateComplaintStatus(options: {
  complaintId: string;
  payload: unknown;
  actorId: string;
  actorName: string;
}) {
  const input = statusUpdateSchema.parse(options.payload);
  const complaint = await Complaint.findById(options.complaintId);

  if (!complaint) {
    throw new AppError("Complaint not found", 404);
  }

  const allowedTransitions = statusTransitions[complaint.status as ComplaintStatus];
  if (!allowedTransitions.includes(input.status as ComplaintStatus)) {
    throw new AppError(`Cannot move complaint from ${complaint.status} to ${input.status}`, 400);
  }

  complaint.status = input.status;
  complaint.timeline.push({
    status: input.status,
    note: input.note,
    actorName: options.actorName,
    createdAt: new Date()
  });

  await complaint.save();

  await createAuditLog({
    actorId: options.actorId,
    complaintId: complaint._id.toString(),
    action: "complaint.status_updated",
    details: {
      status: input.status,
      note: input.note
    }
  });

  try {
    const io = getSocket();
    io.emit("complaint:updated", complaint.toJSON());
    io.to(`complaint:${complaint._id.toString()}`).emit("complaint:timeline", complaint.toJSON());
  } catch {
    // Socket server may not be initialized in tests.
  }

  return complaint;
}
