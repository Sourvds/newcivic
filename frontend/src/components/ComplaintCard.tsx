import { Link } from "react-router-dom";
import type { Complaint } from "../types";
import { StatusBadge } from "./StatusBadge";

export function ComplaintCard({ complaint }: { complaint: Complaint }) {
  return (
    <Link
      to={`/complaints/${complaint._id}`}
      className="block rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-civic-navy">{complaint.title}</h3>
          <p className="mt-2 text-sm text-slate-600">{complaint.description}</p>
        </div>
        <StatusBadge value={complaint.severity} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <StatusBadge value={complaint.status} />
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{complaint.category}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{complaint.department}</span>
      </div>
    </Link>
  );
}

