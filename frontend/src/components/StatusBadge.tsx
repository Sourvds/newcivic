const styles: Record<string, string> = {
  Critical: "bg-red-100 text-red-700",
  High: "bg-orange-100 text-orange-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-emerald-100 text-emerald-700",
  Submitted: "bg-slate-100 text-slate-700",
  "Under Review": "bg-sky-100 text-sky-700",
  Assigned: "bg-indigo-100 text-indigo-700",
  "In Progress": "bg-purple-100 text-purple-700",
  Resolved: "bg-emerald-100 text-emerald-700",
  Rejected: "bg-rose-100 text-rose-700"
};

export function StatusBadge({ value }: { value: string }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[value] ?? "bg-slate-100 text-slate-700"}`}>
      {value}
    </span>
  );
}

