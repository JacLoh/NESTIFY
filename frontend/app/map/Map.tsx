"use client";
import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
<<<<<<< HEAD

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
  const propertyMarkersRef = useRef<L.Marker[]>([]);
  const amenityMarkersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current) return;
    
    // Initialize the map only if it doesn't exist
    if (!mapInstanceRef.current) {
      console.log("✅ Initializing Leaflet map...");
      mapInstanceRef.current = L.map(mapRef.current).setView([1.3521, 103.8198], 13); // Singapore's coordinates
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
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
      if (mapInstanceRef.current) {
        propertyMarkersRef.current.forEach(marker => mapInstanceRef.current!.removeLayer(marker));
        amenityMarkersRef.current.forEach(marker => mapInstanceRef.current!.removeLayer(marker));
      }
    };
  }, [properties, amenities, center]); // ✅ Dependencies updated properly

  return <div ref={mapRef} style={{ width: '100%', height: '100%' }} />;
}
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
