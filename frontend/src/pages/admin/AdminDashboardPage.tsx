import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { MiniBarChart } from "../../components/charts/MiniBarChart";
import { StatusBadge } from "../../components/StatusBadge";
import { StatCard } from "../../components/StatCard";
import { useSocketEvents } from "../../hooks/useSocketEvents";
import { fetchAdminComplaints, fetchAnalyticsSummary, updateComplaintStatus } from "../../services/complaints";

const statuses = ["Submitted", "Under Review", "Assigned", "In Progress", "Resolved", "Rejected"];

export function AdminDashboardPage() {
  const [filters, setFilters] = useState({
    status: "",
    severity: "",
    department: "",
    category: ""
  });
  const queryClient = useQueryClient();
  const complaintsQuery = useQuery({
    queryKey: ["admin-complaints", filters],
    queryFn: () => fetchAdminComplaints(filters)
  });
  const analyticsQuery = useQuery({
    queryKey: ["analytics-summary"],
    queryFn: fetchAnalyticsSummary
  });
  const mutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => updateComplaintStatus(id, { status, note: `Status changed to ${status}` }),
    onSuccess: () => {
      void queryClient.invalidateQueries();
    }
  });

  useSocketEvents();

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total complaints" value={analyticsQuery.data?.totalComplaints ?? 0} />
        <StatCard label="Avg resolution" value={`${analyticsQuery.data?.averageResolutionDays ?? 0} days`} />
        <StatCard label="Open issues" value={complaintsQuery.data?.filter((item) => item.status !== "Resolved").length ?? 0} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <MiniBarChart
          title="Complaints by status"
          items={(analyticsQuery.data?.statusCounts ?? []).map((item) => ({ label: item._id, value: item.count }))}
        />
        <MiniBarChart
          title="Complaints by department"
          items={(analyticsQuery.data?.departmentCounts ?? []).map((item) => ({ label: item._id, value: item.count }))}
        />
      </div>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap gap-3">
          <input
            className="rounded-2xl border border-slate-200 px-4 py-2"
            placeholder="Status"
            value={filters.status}
            onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}
          />
          <input
            className="rounded-2xl border border-slate-200 px-4 py-2"
            placeholder="Severity"
            value={filters.severity}
            onChange={(event) => setFilters((current) => ({ ...current, severity: event.target.value }))}
          />
          <input
            className="rounded-2xl border border-slate-200 px-4 py-2"
            placeholder="Department"
            value={filters.department}
            onChange={(event) => setFilters((current) => ({ ...current, department: event.target.value }))}
          />
          <input
            className="rounded-2xl border border-slate-200 px-4 py-2"
            placeholder="Category"
            value={filters.category}
            onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value }))}
          />
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3">Complaint</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Severity</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Department</th>
                <th className="pb-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {complaintsQuery.data?.map((complaint) => (
                <tr key={complaint._id} className="border-t border-slate-100">
                  <td className="py-4">
                    <div className="font-medium text-civic-navy">{complaint.title}</div>
                    <div className="text-slate-500">{complaint.location.address}</div>
                  </td>
                  <td className="py-4">{complaint.category}</td>
                  <td className="py-4">
                    <StatusBadge value={complaint.severity} />
                  </td>
                  <td className="py-4">
                    <StatusBadge value={complaint.status} />
                  </td>
                  <td className="py-4">{complaint.department}</td>
                  <td className="py-4">
                    <select
                      className="rounded-xl border border-slate-200 px-3 py-2"
                      defaultValue=""
                      onChange={(event) => {
                        if (!event.target.value) return;
                        mutation.mutate({ id: complaint._id, status: event.target.value });
                      }}
                    >
                      <option value="">Update status</option>
                      {statuses
                        .filter((status) => status !== complaint.status)
                        .map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

