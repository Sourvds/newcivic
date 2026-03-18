export type UserRole = "citizen" | "admin";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface TimelineEntry {
  status: string;
  note: string;
  actorName: string;
  createdAt: string;
}

export interface Complaint {
  _id: string;
  title: string;
  description: string;
  category: string;
  severity: string;
  department: string;
  status: string;
  predictedResolutionDays: number;
  imageUrl?: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  analysisMeta: {
    confidence: {
      category: number;
      severity: number;
    };
    modelVersion: string;
    source: string;
  };
  timeline: TimelineEntry[];
  createdAt: string;
  updatedAt: string;
  reporterId?: AuthUser;
}

export interface AnalyticsSummary {
  totalComplaints: number;
  averageResolutionDays: number;
  statusCounts: Array<{ _id: string; count: number }>;
  severityCounts: Array<{ _id: string; count: number }>;
  departmentCounts: Array<{ _id: string; count: number }>;
}

