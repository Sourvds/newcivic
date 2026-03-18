export const complaintStatuses = [
  "Submitted",
  "Under Review",
  "Assigned",
  "In Progress",
  "Resolved",
  "Rejected"
] as const;

export type ComplaintStatus = (typeof complaintStatuses)[number];

export const severityLevels = ["Low", "Medium", "High", "Critical"] as const;
export type SeverityLevel = (typeof severityLevels)[number];

export const categoryLevels = ["Road", "Water", "Sanitation", "Electricity", "Other"] as const;
export type CategoryLevel = (typeof categoryLevels)[number];

export const statusTransitions: Record<ComplaintStatus, ComplaintStatus[]> = {
  Submitted: ["Under Review", "Rejected"],
  "Under Review": ["Assigned", "Rejected"],
  Assigned: ["In Progress", "Rejected"],
  "In Progress": ["Resolved", "Rejected"],
  Resolved: [],
  Rejected: []
};

