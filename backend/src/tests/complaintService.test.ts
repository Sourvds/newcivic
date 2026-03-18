import { beforeEach, describe, expect, it, vi } from "vitest";
import { Complaint } from "../models/Complaint.js";
import { updateComplaintStatus } from "../services/complaintService.js";

vi.mock("../models/Complaint.js", () => ({
  Complaint: {
    findById: vi.fn()
  }
}));

vi.mock("../services/auditService.js", () => ({
  createAuditLog: vi.fn()
}));

vi.mock("../config/socket.js", () => ({
  getSocket: () => ({
    emit: vi.fn(),
    to: () => ({ emit: vi.fn() })
  })
}));

describe("updateComplaintStatus", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rejects invalid status transitions", async () => {
    vi.mocked(Complaint.findById).mockResolvedValue({
      _id: "complaint-1",
      status: "Submitted"
    } as never);

    await expect(
      updateComplaintStatus({
        complaintId: "complaint-1",
        payload: {
          status: "Resolved",
          note: "Closed too early"
        },
        actorId: "admin-1",
        actorName: "admin@localpulse.demo"
      })
    ).rejects.toThrow("Cannot move complaint from Submitted to Resolved");
  });
});

