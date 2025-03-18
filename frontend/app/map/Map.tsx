"use client";
import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

export default function Map({ properties = [], amenities = [], center = null }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    // Initialize the map only if it doesn't exist
    if (!mapInstanceRef.current) {
      console.log("✅ Initializing Leaflet map...");
      mapInstanceRef.current = L.map(mapRef.current).setView([40.7128, -74.0060], 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
    }
    
    // Clear existing markers before adding new ones
    markersRef.current.forEach(marker => mapInstanceRef.current.removeLayer(marker));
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
        iconUrl: '/school-marker.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      }),
      food: L.icon({
        iconUrl: '/food-marker.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      }),
      bus: L.icon({
        iconUrl: '/bus-marker.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      })
    };
    
    // Add property markers
    properties.forEach(property => {
      const popupContent = `
        <div>
          <h3 style="font-weight: bold; margin-bottom: 5px;">${property.title}</h3>
          <p>${property.location}</p>
          <p>$${property.price.toLocaleString()}</p>
          <p>${property.bedrooms} beds · ${property.bathrooms} baths · ${property.sqft} sqft</p>
        </div>
      `;
      
      const marker = L.marker([property.lat, property.lon], { icon: icons.property })
        .addTo(mapInstanceRef.current)
        .bindPopup(popupContent);
      
      markersRef.current.push(marker);
    });
    
    // Add amenity markers
    amenities.forEach(amenity => {
      const popupContent = `
        <div>
          <h3 style="font-weight: bold; margin-bottom: 5px;">${amenity.name}</h3>
          <p>${amenity.type.charAt(0).toUpperCase() + amenity.type.slice(1)}</p>
        </div>
      `;
      
      const marker = L.marker([amenity.lat, amenity.lon], { icon: icons[amenity.type] || icons.property })
        .addTo(mapInstanceRef.current)
        .bindPopup(popupContent);
      
      markersRef.current.push(marker);
    });
    
    // Center the map if center coordinates are provided
    if (center) {
      mapInstanceRef.current.setView([center.lat, center.lon], 14);
    } 
    // Otherwise fit bounds to show all markers if there are any
    else if (properties.length > 0 || amenities.length > 0) {
      const allPoints = [...properties, ...amenities];
      const latLngs = allPoints.map(point => [point.lat, point.lon]);
      const bounds = L.latLngBounds(latLngs);
      mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] });
    }
    
    // Cleanup function
    return () => {
      if (mapInstanceRef.current && !mapRef.current) {
        console.log("🛑 Removing Leaflet map...");
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [properties, amenities, center]);

  return <div ref={mapRef} style={{ width: '100%', height: '100%' }} />;
}