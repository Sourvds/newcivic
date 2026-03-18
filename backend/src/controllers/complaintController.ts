import type { Request, Response } from "express";
import {
  createComplaint,
  getCitizenComplaints,
  getComplaintById,
  getPublicMapComplaints
} from "../services/complaintService.js";

export async function createComplaintController(req: Request, res: Response) {
  const complaint = await createComplaint({
    payload: {
      title: req.body.title,
      description: req.body.description,
      location: {
        lat: req.body.lat,
        lng: req.body.lng,
        address: req.body.address
      }
    },
    reporterId: req.user!.sub,
    reporterName: req.user!.email,
    imageFilename: req.file?.filename
  });

  res.status(201).json({ complaint });
}

export async function getMyComplaintsController(req: Request, res: Response) {
  const complaints = await getCitizenComplaints(req.user!.sub);
  res.json({ complaints });
}

export async function getComplaintDetailController(req: Request, res: Response) {
  const complaint = await getComplaintById(String(req.params.id), req.user!.sub, req.user!.role);
  res.json({ complaint });
}

export async function getPublicMapComplaintsController(_req: Request, res: Response) {
  const complaints = await getPublicMapComplaints();
  res.json({ complaints });
}
