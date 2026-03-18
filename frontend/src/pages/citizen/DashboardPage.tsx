import { useQuery } from "@tanstack/react-query";
import { ComplaintCard } from "../../components/ComplaintCard";
import { StatCard } from "../../components/StatCard";
import { useSocketEvents } from "../../hooks/useSocketEvents";
import { fetchMyComplaints } from "../../services/complaints";

export function DashboardPage() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["my-complaints"],
    queryFn: fetchMyComplaints
  });

  useSocketEvents();

  const resolved = data.filter((item) => item.status === "Resolved").length;
  const urgent = data.filter((item) => ["High", "Critical"].includes(item.severity)).length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total complaints" value={data.length} />
        <StatCard label="Urgent issues" value={urgent} />
        <StatCard label="Resolved" value={resolved} />
      </div>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-civic-navy">My complaints</h2>
        <p className="mt-2 text-sm text-slate-500">Track current status, AI category, and estimated resolution timeline.</p>
        <div className="mt-6 space-y-4">
          {isLoading ? <p>Loading complaints...</p> : null}
          {!isLoading && data.length === 0 ? <p>No complaints yet. Start by reporting an issue.</p> : null}
          {data.map((complaint) => (
            <ComplaintCard key={complaint._id} complaint={complaint} />
          ))}
        </div>
      </div>
    </div>
  );
}

