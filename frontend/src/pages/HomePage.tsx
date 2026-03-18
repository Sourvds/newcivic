import { Link } from "react-router-dom";
import { StatCard } from "../components/StatCard";

export function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] bg-gradient-to-r from-civic-navy via-civic-teal to-civic-slate p-8 text-white shadow-lg">
        <p className="text-sm uppercase tracking-[0.2em] text-white/70">AI-powered civic issue tracker</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold">
          Report local issues in under a minute and route them to the right department instantly.
        </h1>
        <p className="mt-4 max-w-2xl text-white/80">
          LocalPulse combines citizen reporting, explainable AI triage, and real-time admin updates in one civic dashboard.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/report" className="rounded-full bg-white px-5 py-3 font-medium text-civic-navy">
            Report an issue
          </Link>
          <Link to="/map" className="rounded-full border border-white/30 px-5 py-3 font-medium text-white">
            Explore public map
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard label="AI triage" value="Category + severity" helper="Hybrid ML + rules for explainable decisions." />
        <StatCard label="Routing" value="Department mapping" helper="Automatic department assignment with ETA prediction." />
        <StatCard label="Visibility" value="Live dashboard" helper="Citizen tracking and admin updates via Socket.IO." />
      </section>
    </div>
  );
}

