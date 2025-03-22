"use client";
import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

export default function Map({ properties = [], amenities = [], center = null }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const propertyMarkersRef = useRef([]); // Track property markers
  const amenityMarkersRef = useRef([]); // ✅ Track amenity markers separately

  useEffect(() => {
    // ✅ Initialize the map only if it doesn't exist
    if (!mapInstanceRef.current) {
      console.log("✅ Initializing Leaflet map...");
      mapInstanceRef.current = L.map(mapRef.current).setView([1.3521, 103.8198], 13); // Singapore's coordinates
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
    }
    
    // 🧹 Clear old property markers before adding new ones
    propertyMarkersRef.current.forEach(marker => mapInstanceRef.current.removeLayer(marker));
    propertyMarkersRef.current = [];

    // 🧹 Clear old amenity markers before adding new ones
    amenityMarkersRef.current.forEach(marker => mapInstanceRef.current.removeLayer(marker));
    amenityMarkersRef.current = [];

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
      })
    };

    // ✅ Add property markers and track them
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
      
      propertyMarkersRef.current.push(marker); // Track marker
    });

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
        .bindPopup(popupContent);

      amenityMarkersRef.current.push(marker); // ✅ Track amenity markers separately
    });


    // ✅ Center the map on the selected location or fit to bounds
    if (center) {
      mapInstanceRef.current.setView([center.lat, center.lon], 14);
    } else if (properties.length > 0 || amenities.length > 0) {
      const allPoints = [...properties, ...amenities];
      const latLngs = allPoints.map(point => [point.lat, point.lon]);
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
