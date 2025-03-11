import { MapContainer, TileLayer, Marker, Popup, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";
import React from "react";

const customIcon = new L.Icon({
  iconUrl: "/app/map/map_marker.png", // Ensure this file exists in the correct directory
  iconSize: [35, 45], // Adjust marker size for better visibility
  iconAnchor: [17, 45],
  popupAnchor: [1, -34],
});

interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lat: number;
  lon: number;
}

interface MapProps {
  properties: Property[];
}

export default function Map({ properties }: MapProps) {
  useEffect(() => {
    if (typeof window !== "undefined") {
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "/leaflet/marker-icon-2x.png",
        iconUrl: "/leaflet/marker-icon.png",
        shadowUrl: "/leaflet/marker-shadow.png",
      });
    }
  }, []);

  return (
    <MapContainer center={[properties[0]?.lat || 40.7128, properties[0]?.lon || -74.006]} zoom={12} className="h-full w-full">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {properties.map((property) => (
        <Marker key={property.id} position={[property.lat, property.lon]} icon={customIcon}>
          <Popup>
            <div className="text-sm font-semibold">{property.title}</div>
            <div className="text-xs text-gray-500">{property.location}</div>
            <div className="text-xs font-bold">${property.price}</div>
          </Popup>
          <Tooltip direction="top" offset={[0, -10]} opacity={1} permanent>
            {property.title}
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}