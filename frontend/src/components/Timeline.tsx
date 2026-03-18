import type { TimelineEntry } from "../types";

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="space-y-4">
      {entries.map((entry, index) => (
        <div key={`${entry.status}-${index}`} className="flex gap-4">
          <div className="mt-1 h-3 w-3 rounded-full bg-civic-clay" />
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="font-semibold text-civic-navy">{entry.status}</p>
            <p className="text-sm text-slate-600">{entry.note}</p>
            <p className="mt-1 text-xs text-slate-400">
              {new Date(entry.createdAt).toLocaleString()} by {entry.actorName}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

