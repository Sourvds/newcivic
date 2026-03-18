import { api } from "./api";
import type { Complaint } from "../types";

export async function fetchMyComplaints() {
  const { data } = await api.get<{ complaints: Complaint[] }>("/complaints/me");
  return data.complaints;
}

export async function fetchComplaint(id: string) {
  const { data } = await api.get<{ complaint: Complaint }>(`/complaints/${id}`);
  return data.complaint;
}

export async function fetchPublicMapComplaints() {
  const { data } = await api.get<{ complaints: Complaint[] }>("/complaints/public/map");
  return data.complaints;
}

export async function createComplaint(formData: FormData) {
  const { data } = await api.post<{ complaint: Complaint }>("/complaints", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
  return data.complaint;
}

export async function fetchAdminComplaints(params: Record<string, string>) {
  const { data } = await api.get<{ complaints: Complaint[] }>("/admin/complaints", { params });
  return data.complaints;
}

export async function updateComplaintStatus(id: string, payload: { status: string; note: string }) {
  const { data } = await api.patch<{ complaint: Complaint }>(`/admin/complaints/${id}/status`, payload);
  return data.complaint;
}

export async function fetchAnalyticsSummary() {
  const { data } = await api.get<{ summary: import("../types").AnalyticsSummary }>("/admin/analytics/summary");
  return data.summary;
}

