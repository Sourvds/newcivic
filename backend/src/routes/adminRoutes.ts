import { Router } from "express";
import {
  getAdminComplaintsController,
  getAnalyticsSummaryController,
  updateComplaintStatusController
} from "../controllers/adminController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole("admin"));
adminRouter.get("/complaints", asyncHandler(getAdminComplaintsController));
adminRouter.patch("/complaints/:id/status", asyncHandler(updateComplaintStatusController));
adminRouter.get("/analytics/summary", asyncHandler(getAnalyticsSummaryController));

