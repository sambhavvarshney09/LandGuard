import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface InteractiveMapProps {
  location: string;
  riskLevel: "low" | "medium" | "high";
  lat?: number;
  lon?: number;
}

export function InteractiveMap({
  location,
  riskLevel,
  lat,
  lon,
}: InteractiveMapProps) {

  const riskColors = {
    low: "#10b981",
    medium: "#f59e0b",
    high: "#ef4444",
  };

  const position: [number, number] =
    lat && lon ? [lat, lon] : [28.6139, 77.2090];

  const icon = L.divIcon({
    className: "custom-marker",
    html: `
      <div style="
        background:${riskColors[riskLevel]};
        width:18px;
        height:18px;
        border-radius:50%;
        border:3px solid white;
        box-shadow:0 0 8px rgba(0,0,0,0.5);
      "></div>
    `,
    iconSize: [18, 18],
  });

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
      <h2 className="text-white text-xl font-semibold mb-6">
        Risk Area Map
      </h2>

      <div className="w-full h-96 rounded-xl overflow-hidden">

        <MapContainer
          center={position}
          zoom={9}
          scrollWheelZoom
          className="h-full w-full"
        >

          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={position} icon={icon}>
            <Popup>
              <b>{location}</b>
              <br />
              Landslide Risk:{" "}
              <b style={{ color: riskColors[riskLevel] }}>
                {riskLevel.toUpperCase()}
              </b>
            </Popup>
          </Marker>

        </MapContainer>

      </div>

      <div className="mt-4 grid grid-cols-3 gap-4 text-center text-sm">
        <div className="text-slate-400">🟢 Low Risk</div>
        <div className="text-slate-400">🟠 Medium Risk</div>
        <div className="text-slate-400">🔴 High Risk</div>
      </div>

    </div>
  );
}
