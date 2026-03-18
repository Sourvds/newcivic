import { Router } from "express";
import {
  createComplaintController,
  getComplaintDetailController,
  getMyComplaintsController,
  getPublicMapComplaintsController
} from "../controllers/complaintController.js";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const complaintRouter = Router();

complaintRouter.get("/public/map", asyncHandler(getPublicMapComplaintsController));
complaintRouter.post("/", requireAuth, upload.single("image"), asyncHandler(createComplaintController));
complaintRouter.get("/me", requireAuth, asyncHandler(getMyComplaintsController));
complaintRouter.get("/:id", requireAuth, asyncHandler(getComplaintDetailController));

