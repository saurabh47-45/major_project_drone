import { MapContainer, TileLayer, useMap } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";
import "leaflet.heat";

const heatData = [
  [19.0760, 72.8777, 0.9],
  [19.2183, 72.9781, 0.7],
  [19.1197, 72.8464, 0.6],
  [19.0330, 73.0297, 0.8],
];

function HeatLayer() {
  const map = useMap();

  useEffect(() => {
    const heat = L.heatLayer(heatData, {
      radius: 25,
      blur: 15,
      maxZoom: 17,
    });

    heat.addTo(map);

    return () => {
      map.removeLayer(heat);
    };
  }, [map]);

  return null;
}

export default function TrafficHeatmap() {
  return (
    <MapContainer
      center={[19.0760, 72.8777]}
      zoom={11}
      style={{ height: "600px", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <HeatLayer />
    </MapContainer>
  );
}