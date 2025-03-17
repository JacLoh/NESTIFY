"use client";
import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

export default function Map({ properties = [], amenities = [], center = null }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  // Define custom icons
  const icons = {
    property: createIcon('/marker-icon.png'),
    school: createIcon('/school-marker.png'),
    food: createIcon('/food-marker.png'),
    bus: createIcon('/bus-marker.png'),
  };

  useEffect(() => {
    initializeMap();
    updateMarkers();

    return cleanupMap;
  }, [properties, amenities, center]);

  function initializeMap() {
    if (!mapInstanceRef.current) {
      console.log("✅ Initializing Leaflet map...");
      mapInstanceRef.current = L.map(mapRef.current).setView([40.7128, -74.0060], 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
    }
  }

  function updateMarkers() {
    clearMarkers();
    addMarkers(properties, 'property');
    addMarkers(amenities);
    adjustMapView();
  }

  function clearMarkers() {
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];
  }

  function addMarkers(data, type) {
    data.forEach(item => {
      const popupContent = createPopupContent(item, type);
      const iconType = icons[item.type] || icons.property;
      
      const marker = L.marker([item.lat, item.lon], { icon: iconType })
        .addTo(mapInstanceRef.current)
        .bindPopup(popupContent);

      markersRef.current.push(marker);
    });
  }

  function adjustMapView() {
    if (center) {
      mapInstanceRef.current.setView([center.lat, center.lon], 14);
    } else if (properties.length || amenities.length) {
      const bounds = L.latLngBounds(
        [...properties, ...amenities].map(p => [p.lat, p.lon])
      );
      mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] });
    }
  }

  function cleanupMap() {
    if (mapInstanceRef.current && !mapRef.current) {
      console.log("🛑 Removing Leaflet map...");
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }
  }

  return <div ref={mapRef} style={{ width: '100%', height: '100%', borderRadius: '10px' }} />;
}

// Helper Functions
function createIcon(url) {
  return L.icon({
    iconUrl: url,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });
}

function createPopupContent(item, type) {
  if (type === 'property') {
    return `
      <div>
        <h3 style="font-weight: bold; margin-bottom: 5px;">${item.title}</h3>
        <p>${item.location}</p>
        <p>$${item.price()}</p>
        <p>${item.bedrooms} beds · ${item.bathrooms} baths · ${item.sqft} sqft</p>
      </div>
    `;
  }
  return `
    <div>
      <h3 style="font-weight: bold; margin-bottom: 5px;">${item.name}</h3>
      <p>${item.type.charAt(0).toUpperCase() + item.type.slice(1)}</p>
    </div>
  `;
}
