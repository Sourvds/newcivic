import { AuditLog } from "../models/AuditLog.js";

export async function createAuditLog(options: {
  actorId?: string;
  complaintId?: string;
  action: string;
  details?: Record<string, unknown>;
}) {
  await AuditLog.create({
    actorId: options.actorId,
    complaintId: options.complaintId,
    action: options.action,
    details: options.details ?? {}
  });
}

