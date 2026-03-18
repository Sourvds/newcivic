import mongoose, { Schema, type InferSchemaType } from "mongoose";

const departmentSchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    contactEmail: { type: String, required: true },
    supportedCategories: [{ type: String, required: true }],
    defaultResolutionDays: { type: Number, required: true }
  },
  { timestamps: true }
);

export type DepartmentDocument = InferSchemaType<typeof departmentSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Department = mongoose.model("Department", departmentSchema);

