"use client";
import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

interface Property {
  id: string | number;
  title: string;
  location: string;
  price: number;
  description: string;
  image_url: string;
  type: string;
  latitude: number;
  longitude: number;
}

interface Amenity {
  id: string | number;
  name: string;
  lat: number;
  lon: number;
  type?: 'school' | 'food' | 'bus' | 'mrt';
}

interface MapProps {
  properties: Property[];
  amenities: Amenity[];
  center: { lat: number; lon: number };
  zoom?: number;
}

export default function Map({ 
  properties = [], 
  amenities = [], 
  center,
  zoom = 13
}: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const propertyMarkersRef = useRef<L.Marker[]>([]);
  const amenityMarkersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current) return;
    
    // Initialize the map only if it doesn't exist
    if (!mapInstanceRef.current) {
      console.log("✅ Initializing Leaflet map...");
      mapInstanceRef.current = L.map(mapRef.current).setView([center.lat, center.lon], zoom);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
    } else {
      // Update view when center or zoom changes
      mapInstanceRef.current.setView([center.lat, center.lon], zoom, {
        animate: true,
        duration: 1
      });
    }
    
    // Clear existing markers before adding new ones
    markersRef.current.forEach(marker => mapInstanceRef.current?.removeLayer(marker));
    markersRef.current = [];
    
    // Create marker icons for different point types
    const icons = {
      property: L.icon({
        iconUrl: '/marker-icon.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      }),
      school: L.icon({
        iconUrl: '/school.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      }),
      food: L.icon({
        iconUrl: '/food.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      }),
      bus: L.icon({
        iconUrl: '/bus.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      }),
      mrt: L.icon({
        iconUrl: '/mrt.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      })
    };

    // ✅ Add property markers and track them
    properties.forEach(property => {
      const formattedPrice = new Intl.NumberFormat("en-SG", {
        currency: "SGD",
        minimumFractionDigits: 0
      }).format(property.price);

      const popupContent = `
        <div>
          <h3 style="font-weight: bold; margin-bottom: 5px;">${property.title}</h3>
          <p>${property.location}</p>
          <p>$${formattedPrice}</p>
          <p>${property.type}</p>
        </div>
      `;
      
      const marker = L.marker([property.latitude, property.longitude], { icon: icons.property })
        .addTo(mapInstanceRef.current!)
        .bindPopup(popupContent);
      
      propertyMarkersRef.current.push(marker); // Track marker
    });
    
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
      const marker = L.marker([amenity.lat, amenity.lon], { 
        icon: amenity.type ? icons[amenity.type] : icons.property 
      })
        .addTo(mapInstanceRef.current!)
        .bindPopup(popupContent);

      amenityMarkersRef.current.push(marker); // ✅ Track amenity markers separately
    });

    return () => {
      console.log("🛑 Cleaning up markers...");
      if (mapInstanceRef.current) {
        propertyMarkersRef.current.forEach(marker => mapInstanceRef.current!.removeLayer(marker));
        amenityMarkersRef.current.forEach(marker => mapInstanceRef.current!.removeLayer(marker));
      }
    };
  }, [properties, amenities, center, zoom]);

  return <div ref={mapRef} style={{ width: '100%', height: '100%' }} />;
}
