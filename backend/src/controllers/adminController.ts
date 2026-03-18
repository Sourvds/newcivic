import type { Request, Response } from "express";
import { getAnalyticsSummary } from "../services/analyticsService.js";
import { getAdminComplaints, updateComplaintStatus } from "../services/complaintService.js";

export async function getAdminComplaintsController(req: Request, res: Response) {
  const complaints = await getAdminComplaints({
    status: typeof req.query.status === "string" ? req.query.status : undefined,
    severity: typeof req.query.severity === "string" ? req.query.severity : undefined,
    department: typeof req.query.department === "string" ? req.query.department : undefined,
    category: typeof req.query.category === "string" ? req.query.category : undefined,
    from: typeof req.query.from === "string" ? req.query.from : undefined,
    to: typeof req.query.to === "string" ? req.query.to : undefined
  });
  res.json({ complaints });
}

export async function updateComplaintStatusController(req: Request, res: Response) {
  const complaint = await updateComplaintStatus({
    complaintId: String(req.params.id),
    payload: req.body,
    actorId: req.user!.sub,
    actorName: req.user!.email
  });
  res.json({ complaint });
}

export async function getAnalyticsSummaryController(_req: Request, res: Response) {
  const summary = await getAnalyticsSummary();
  res.json({ summary });
}
