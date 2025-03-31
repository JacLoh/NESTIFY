"use client";
import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

<<<<<<< Updated upstream
export default function Map({ properties = [], amenities = [], center = null }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const propertyMarkersRef = useRef([]); // Track property markers
  const amenityMarkersRef = useRef([]); // ✅ Track amenity markers separately

  useEffect(() => {
    // ✅ Initialize the map only if it doesn't exist
=======
interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  bedrooms?: number;
  bathrooms?: number;
  sqft?: number;
  latitude: number;
  longitude: number;
}

interface Amenity {
  id: string | number;
  name: string;
  lat: number;
  lon: number;
  type?: 'school' | 'food' | 'bus';
}

interface MapProps {
  properties: Property[];
  amenities: Amenity[];
  center: { lat: number; lon: number } | null;
}

export default function Map({ properties = [], amenities = [], center = null }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current) return;
    
    // Initialize the map only if it doesn't exist
>>>>>>> Stashed changes
    if (!mapInstanceRef.current) {
      console.log("✅ Initializing Leaflet map...");
      mapInstanceRef.current = L.map(mapRef.current).setView([1.3521, 103.8198], 13); // Singapore's coordinates
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
    }
    
<<<<<<< Updated upstream
    // 🧹 Clear old property markers before adding new ones
    propertyMarkersRef.current.forEach(marker => mapInstanceRef.current.removeLayer(marker));
    propertyMarkersRef.current = [];

    // 🧹 Clear old amenity markers before adding new ones
    amenityMarkersRef.current.forEach(marker => mapInstanceRef.current.removeLayer(marker));
    amenityMarkersRef.current = [];

=======
    // Clear existing markers before adding new ones
    markersRef.current.forEach(marker => mapInstanceRef.current?.removeLayer(marker));
    markersRef.current = [];
    
>>>>>>> Stashed changes
    // Create marker icons for different point types
    const icons = {
      property: L.icon({
        iconUrl: '/map/map_marker.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      }),
      school: L.icon({
<<<<<<< Updated upstream
        iconUrl: '/school.png',
=======
        iconUrl: '/map/school.png',
>>>>>>> Stashed changes
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      }),
      food: L.icon({
<<<<<<< Updated upstream
        iconUrl: '/food.png',
=======
        iconUrl: '/map/food.png',
>>>>>>> Stashed changes
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      }),
      bus: L.icon({
<<<<<<< Updated upstream
        iconUrl: '/bus.png',
=======
        iconUrl: '/map/bus.png',
>>>>>>> Stashed changes
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      })
    };

    // ✅ Add property markers and track them
    properties.forEach(property => {
      const popupContent = `
        <div>
          <h3 style="font-weight: bold; margin-bottom: 5px;">${property.title}</h3>
          <p>${property.location}</p>
          <p>$${property.price.toLocaleString()}</p>
          <p>${property.bedrooms || 0} beds · ${property.bathrooms || 0} baths · ${property.sqft || 0} sqft</p>
        </div>
      `;
      
      const marker = L.marker([property.latitude, property.longitude], { icon: icons.property })
        .addTo(mapInstanceRef.current!)
        .bindPopup(popupContent);
      
      propertyMarkersRef.current.push(marker); // Track marker
    });
<<<<<<< Updated upstream

    // ✅ Add amenity markers and track them separately
    // ✅ Prevent errors by validating the `amenity` object
    amenities.forEach((amenity) => {
      if (!amenity || typeof amenity.lat !== "number" || typeof amenity.lon !== "number" || isNaN(amenity.lat) || isNaN(amenity.lon)) {
        console.warn("Skipping invalid amenity:", amenity);
        return;
      }

      const popupContent = `<strong>${amenity.name}</strong>`;

      const marker = L.marker([amenity.lat, amenity.lon], {
        icon: icons[amenity.type] || icons.property,
      })
        .addTo(mapInstanceRef.current)
=======
    
    // Add amenity markers
    console.log("Received amenities:", amenities);
    amenities.forEach(amenity => {
      console.log("Processing amenity:", amenity);
      const popupContent = `
        <div>
          <h3 style="font-weight: bold; margin-bottom: 5px;">${amenity.name}</h3>
          <p>${amenity.type ? amenity.type.charAt(0).toUpperCase() + amenity.type.slice(1) : 'Amenity'}</p>
        </div>
      `;
      
      console.log("Adding marker for amenity at coordinates:", amenity.lat, amenity.lon);
      const marker = L.marker([amenity.lat, amenity.lon], { icon: icons[amenity.type || 'property'] || icons.property })
        .addTo(mapInstanceRef.current!)
>>>>>>> Stashed changes
        .bindPopup(popupContent);

      amenityMarkersRef.current.push(marker); // ✅ Track amenity markers separately
    });


    // ✅ Center the map on the selected location or fit to bounds
    if (center) {
      mapInstanceRef.current.setView([center.lat, center.lon], 14);
    } else if (properties.length > 0 || amenities.length > 0) {
      const allPoints = [...properties, ...amenities];
      const latLngs = allPoints.map(point => [
        'latitude' in point ? point.latitude : point.lat,
        'longitude' in point ? point.longitude : point.lon
      ] as L.LatLngExpression);
      const bounds = L.latLngBounds(latLngs);
      mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] });
    }

    return () => {
      console.log("🛑 Cleaning up markers...");
      propertyMarkersRef.current.forEach(marker => mapInstanceRef.current.removeLayer(marker));
      amenityMarkersRef.current.forEach(marker => mapInstanceRef.current.removeLayer(marker));
    };
  }, [properties, amenities, center]); // ✅ Dependencies updated properly

  return <div ref={mapRef} style={{ width: '100%', height: '100%' }} />;
}
