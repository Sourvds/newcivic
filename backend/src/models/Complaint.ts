import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { categoryLevels, complaintStatuses, severityLevels } from "../constants/complaints.js";

const timelineEntrySchema = new Schema(
  {
    status: { type: String, enum: complaintStatuses, required: true },
    note: { type: String, required: true },
    actorName: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  },
  { _id: false }
);

const complaintSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    reporterId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    category: { type: String, enum: categoryLevels, default: "Other" },
    severity: { type: String, enum: severityLevels, default: "Medium" },
    department: { type: String, default: "Manual Review" },
    status: { type: String, enum: complaintStatuses, default: "Submitted" },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
      address: { type: String, required: true }
    },
    imageUrl: { type: String },
    predictedResolutionDays: { type: Number, default: 7 },
    analysisMeta: {
      confidence: {
        category: { type: Number, default: 0 },
        severity: { type: Number, default: 0 }
      },
      modelVersion: { type: String, default: "fallback-v1" },
      source: { type: String, default: "fallback" }
    },
    timeline: { type: [timelineEntrySchema], default: [] }
  },
  { timestamps: true }
);

export type ComplaintDocument = InferSchemaType<typeof complaintSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Complaint = mongoose.model("Complaint", complaintSchema);

