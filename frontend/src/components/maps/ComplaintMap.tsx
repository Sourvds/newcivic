import { MapContainer, Marker, Popup, TileLayer, useMapEvents } from "react-leaflet";
import L from "leaflet";
import type { Complaint } from "../../types";
import "leaflet/dist/leaflet.css";

const icon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

function LocationPicker({
  onPick
}: {
  onPick: (coords: { lat: number; lng: number }) => void;
}) {
  useMapEvents({
    click(event) {
      onPick(event.latlng);
    }
  });

  return null;
}

export function ComplaintMap({
  complaints,
  selectedLocation,
  onPick
}: {
  complaints?: Complaint[];
  selectedLocation?: { lat: number; lng: number };
  onPick?: (coords: { lat: number; lng: number }) => void;
}) {
  const center = selectedLocation ?? complaints?.[0]?.location ?? { lat: 18.5204, lng: 73.8567 };

  return (
    <MapContainer center={[center.lat, center.lng]} zoom={12} className="h-[360px] w-full rounded-3xl">
      <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {onPick ? <LocationPicker onPick={onPick} /> : null}
      {complaints?.map((complaint) => (
        <Marker key={complaint._id} position={[complaint.location.lat, complaint.location.lng]} icon={icon}>
          <Popup>
            <strong>{complaint.title}</strong>
            <div>{complaint.category}</div>
            <div>{complaint.severity}</div>
          </Popup>
        </Marker>
      ))}
      {selectedLocation ? <Marker position={[selectedLocation.lat, selectedLocation.lng]} icon={icon} /> : null}
    </MapContainer>
  );
}

