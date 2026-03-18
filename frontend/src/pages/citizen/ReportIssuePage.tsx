import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ComplaintMap } from "../../components/maps/ComplaintMap";
import { createComplaint } from "../../services/complaints";

export function ReportIssuePage() {
  const navigate = useNavigate();
  const [selectedLocation, setSelectedLocation] = useState({ lat: 18.5204, lng: 73.8567 });
  const [address, setAddress] = useState("Pune City Center");
  const mutation = useMutation({
    mutationFn: createComplaint,
    onSuccess: (complaint) => {
      navigate(`/complaints/${complaint._id}`);
    }
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set("lat", String(selectedLocation.lat));
    formData.set("lng", String(selectedLocation.lng));
    formData.set("address", address);
    mutation.mutate(formData);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <form className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm" onSubmit={handleSubmit}>
        <h1 className="text-3xl font-semibold text-civic-navy">Report an issue</h1>
        <p className="mt-2 text-sm text-slate-500">Describe the problem clearly and pin the affected location on the map.</p>

        <div className="mt-6 space-y-4">
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" name="title" placeholder="Issue title" required />
          <textarea
            className="min-h-36 w-full rounded-2xl border border-slate-200 px-4 py-3"
            name="description"
            placeholder="Describe the civic issue, urgency, and nearby landmarks"
            required
          />
          <input
            className="w-full rounded-2xl border border-slate-200 px-4 py-3"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Address or landmark"
            required
          />
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" type="file" name="image" accept="image/png,image/jpeg,image/webp" />
          {mutation.isError ? <p className="text-sm text-red-600">Submission failed. Please check the form and try again.</p> : null}
          <button className="rounded-2xl bg-civic-navy px-5 py-3 text-white" disabled={mutation.isPending} type="submit">
            {mutation.isPending ? "Submitting..." : "Submit complaint"}
          </button>
        </div>
      </form>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-civic-navy">Pick issue location</h2>
        <p className="mt-2 text-sm text-slate-500">Click the map to place the issue marker. Current coordinates update automatically.</p>
        <div className="mt-4">
          <ComplaintMap
            selectedLocation={selectedLocation}
            onPick={(coords) => {
              setSelectedLocation(coords);
            }}
          />
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Selected: {selectedLocation.lat.toFixed(4)}, {selectedLocation.lng.toFixed(4)}
        </p>
      </div>
    </div>
  );
}

