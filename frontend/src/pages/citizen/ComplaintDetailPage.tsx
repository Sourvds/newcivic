import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { StatusBadge } from "../../components/StatusBadge";
import { Timeline } from "../../components/Timeline";
import { ComplaintMap } from "../../components/maps/ComplaintMap";
import { useSocketEvents } from "../../hooks/useSocketEvents";
import { fetchComplaint } from "../../services/complaints";

export function ComplaintDetailPage() {
  const { id = "" } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["complaint", id],
    queryFn: () => fetchComplaint(id),
    enabled: Boolean(id)
  });

  useSocketEvents(id);

  if (isLoading || !data) {
    return <div className="rounded-3xl bg-white p-6 shadow-sm">Loading complaint details...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-civic-navy">{data.title}</h1>
            <p className="mt-2 max-w-3xl text-slate-600">{data.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <StatusBadge value={data.status} />
            <StatusBadge value={data.severity} />
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Category</p>
            <p className="mt-1 font-semibold">{data.category}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Department</p>
            <p className="mt-1 font-semibold">{data.department}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">ETA</p>
            <p className="mt-1 font-semibold">{data.predictedResolutionDays} days</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">AI confidence</p>
            <p className="mt-1 font-semibold">
              {(data.analysisMeta.confidence.category * 100).toFixed(0)}% / {(data.analysisMeta.confidence.severity * 100).toFixed(0)}%
            </p>
          </div>
        </div>
        {data.imageUrl ? (
          <div className="mt-6">
            <img alt={data.title} className="max-h-80 w-full rounded-3xl object-cover" src={data.imageUrl} />
          </div>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-civic-navy">Status timeline</h2>
          <div className="mt-6">
            <Timeline entries={data.timeline} />
          </div>
        </div>
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-civic-navy">Location</h2>
          <div className="mt-4">
            <ComplaintMap complaints={[data]} />
          </div>
          <p className="mt-4 text-sm text-slate-500">{data.location.address}</p>
        </div>
      </div>
    </div>
  );
}
