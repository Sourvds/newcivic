import { useQuery } from "@tanstack/react-query";
import { ComplaintMap } from "../../components/maps/ComplaintMap";
import { fetchPublicMapComplaints } from "../../services/complaints";

export function PublicMapPage() {
  const { data = [] } = useQuery({
    queryKey: ["public-map"],
    queryFn: fetchPublicMapComplaints
  });

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-semibold text-civic-navy">Public issue map</h1>
      <p className="mt-2 text-sm text-slate-500">Explore recent complaints across the city with category and severity markers.</p>
      <div className="mt-6">
        <ComplaintMap complaints={data} />
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        <span className="rounded-full bg-red-100 px-3 py-1 text-red-700">Critical</span>
        <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">High</span>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-700">Medium</span>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">Low</span>
      </div>
    </div>
  );
}

