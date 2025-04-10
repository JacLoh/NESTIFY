"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import dynamic from "next/dynamic";
const Map = dynamic(() => import("@/app/map/Map"), { ssr: false });

interface Amenity {
  id: string | number;
  name: string;
  lat: number;
  lon: number;
  type?: "school" | "food" | "bus" | "mrt";
}

interface Amenities {
  schools: Amenity[];
  foodPlaces: Amenity[];
  busStops: Amenity[];
  mrtStations?: Amenity[];
}

interface Property {
  id: number;
  title: string;
  location: string;
  town: string;
  price: number;
  description: string;
  image_url: string;
  type: string;
  latitude: number;
  longitude: number;
}

interface Feature {
  properties: { Description: string };
  geometry: { coordinates: any };
}

export default function PropertyDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [property, setProperty] = useState<Property | null>(null);
  const [amenities, setAmenities] = useState<Amenities>({
    schools: [],
    foodPlaces: [],
    busStops: [],
    mrtStations: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [amenitiesLoading, setAmenitiesLoading] = useState(false);

  function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
  
    if (!token || !userId) {
      router.push("/login");
      return;
    }
  
    const fetchPropertyData = async () => {
      try {
        const [propertyRes, bookmarksRes] = await Promise.all([
          fetch(`http://localhost:5001/api/properties/${id}`),
          fetch(`http://localhost:5001/api/bookmarks/${userId}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);
  
        if (!propertyRes.ok) throw new Error("Failed to fetch property.");
        const propertyData = await propertyRes.json();
        setProperty(propertyData);
  
        if (bookmarksRes.ok) {
          const bookmarks = await bookmarksRes.json();
          const isMarked = bookmarks.some((b: any) => Number(b.property_id) === Number(id));
          setIsBookmarked(isMarked);
        }
      } catch (err) {
        setError("Error loading property data.");
      } finally {
        setLoading(false);
      }
    };
  
    fetchPropertyData();
  }, [id, router]);
  

  async function fetchHawkerCentres() {
    try {
      const datasetId = "d_4a086da0a5553be1d89383cd90d07ecd"; // Hawker Centers Dataset
      const apiUrl = `https://api-open.data.gov.sg/v1/public/api/datasets/${datasetId}/poll-download`;

      let response = await fetch(apiUrl);
      if (!response.ok) throw new Error("Failed to fetch poll-download data");

      const jsonData = await response.json();
      if (jsonData["code"] !== 0) throw new Error(jsonData["errMsg"]);

      const fetchUrl = jsonData["data"]["url"];
      response = await fetch(fetchUrl);
      if (!response.ok) throw new Error("Failed to fetch hawker center data");

      const hawkerData = await response.json();

      const foodPlaces = hawkerData?.features?.map((feature: Feature, index: number) => {
        const coords = feature.geometry.coordinates;
        // Skip if we don't have valid coordinates
        if (!Array.isArray(coords) || coords.length < 2 ||
            typeof coords[0] !== 'number' || typeof coords[1] !== 'number') return null;
        
        const lat = coords[1] as number;
        const lon = coords[0] as number;
        
        // Only include if within 5km radius
        if (property && property.latitude && property.longitude) {
          const distance = calculateDistance(
            property.latitude,
            property.longitude,
            lat,
            lon
          );
          if (distance > 5) return null;
        }

        return {
        id: index + 1,
        name:
          feature.properties.Description.match(/<th>NAME<\/th>\s*<td>(.*?)<\/td>/)?.[1] ||
          "Unknown Hawker Centre",
        lat,
        lon,
        type: 'food' as const
      };
      }).filter(Boolean);

      setAmenities((prev) => ({ ...prev, foodPlaces: foodPlaces || [] }));
    } catch (error) {
      console.error("Error fetching hawker centers:", error);
    }
  }

  async function fetchSchoolZones() {
    try {
      const datasetId = "d_abf023b38d9bc451484e3d67b562bc5c"; // School Zones Dataset
      const apiUrl = `https://api-open.data.gov.sg/v1/public/api/datasets/${datasetId}/poll-download`;
  
      let response = await fetch(apiUrl);
      if (!response.ok) throw new Error("Failed to fetch poll-download data");
  
      const jsonData = await response.json();
      if (jsonData["code"] !== 0) throw new Error(jsonData["errMsg"]);
  
      const fetchUrl = jsonData["data"]["url"];
      response = await fetch(fetchUrl);
      if (!response.ok) throw new Error("Failed to fetch school data");
  
      const schoolData = await response.json();
  
      const schools = schoolData?.features?.map((feature: Feature, index: number) => {
        try {
          // School coordinates are nested arrays, get the first point
          const coordinates = feature.geometry.coordinates;
          if (!Array.isArray(coordinates) || !Array.isArray(coordinates[0]) || !Array.isArray(coordinates[0][0])) {
            console.warn("Invalid school coordinates structure:", feature);
            return null;
          }
          
          const [lon, lat] = coordinates[0][0];
          if (typeof lon !== 'number' || typeof lat !== 'number') {
            console.warn("Invalid coordinate values:", coordinates[0][0]);
            return null;
          }

          // Coordinates are already extracted above

          // Only include if within 5km radius
          if (property && property.latitude && property.longitude) {
            const distance = calculateDistance(
              property.latitude,
              property.longitude,
              lat,
              lon
            );
            if (distance > 5) return null;
          }
          
          return {
            id: index + 1,
            name: feature.properties.Description.match(/<th>SITENAME<\/th>\s*<td>(.*?)<\/td>/)?.[1] || "Unknown School",
            lon,
            lat,
            type: 'school' as const
          };
        } catch (error) {
          console.warn("Error processing school:", error, feature);
          return null;
        }
      }).filter(Boolean);
  
      setAmenities((prev) => ({ ...prev, schools: schools || [] }));
    } catch (error) {
      console.error("Error fetching school zones:", error);
    }
  }

  async function fetchBusStopsAndMRT() {
    try {
      const busStopsDatasetId = "d_be2accb464cc5600de937eb9000a0255"; // Bus Stops
      const mrtDatasetId = "d_b39d3a0871985372d7e1637193335da5"; // MRT Stations
  
      const fetchData = async (datasetId: string) => {
        const apiUrl = `https://data.gov.sg/api/action/datastore_search?resource_id=${datasetId}`;
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error(`Failed to fetch dataset ${datasetId}`);
        return await response.json();
      };
  
      const [busStopsData, mrtData] = await Promise.all([
        fetchData(busStopsDatasetId),
        fetchData(mrtDatasetId),
      ]);
  
      // Process bus stops
      const busStops = (busStopsData.result?.records || [])
        .map((record: { x_coord: string; y_coord: string; bus_stop_desc_txt: string; bus_stop_cd: any; }, index: any) => {
          const lat = parseFloat(record.x_coord);
          const lon = parseFloat(record.y_coord);
          const name = record.bus_stop_desc_txt || `Bus Stop ${record.bus_stop_cd}`;
          if (isNaN(lat) || isNaN(lon)) return null;

          // Only include if within 5km radius
          if (property && property.latitude && property.longitude) {
            const distance = calculateDistance(
              property.latitude,
              property.longitude,
              lat,
              lon
            );
            if (distance > 5) return null;
          }
  
          return {
            id: `bus-${index}`,
            name,
            lat,
            lon,
            type: 'bus' as const
          };
        })
        .filter(Boolean);

      // Process MRT stations
      const mrtStations = (mrtData.result?.records || [])
        .map((record: { x_coord: string; y_coord: string; stn_name: string; }, index: any) => {
          const lat = parseFloat(record.x_coord);
          const lon = parseFloat(record.y_coord);
          if (isNaN(lat) || isNaN(lon)) return null;

          // Only include if within 5km radius
          if (property && property.latitude && property.longitude) {
            const distance = calculateDistance(
              property.latitude,
              property.longitude,
              lat,
              lon
            );
            if (distance > 5) return null;
          }

          return {
            id: `mrt-${index}`,
            name: record.stn_name,
            lat,
            lon,
            type: 'mrt' as const
          };
        })
        .filter(Boolean);

      setAmenities((prev) => ({
        ...prev,
        busStops: busStops || [],
        mrtStations: mrtStations || []
      }));
    } catch (error) {
      console.error("Error fetching transport data:", error);
    }
  }

  // Fetch amenities
  useEffect(() => {
    if (property) {
      setAmenitiesLoading(true);
      Promise.all([
        fetchHawkerCentres(),
        fetchSchoolZones(),
        fetchBusStopsAndMRT()
      ]).finally(() => {
        setAmenitiesLoading(false);
      });
    }
  }, [property]);

  const handleBookmark = async () => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
  
    if (!token || !userId) {
      router.push("/login");
      return;
    }
  
    const url = "http://localhost:5001/api/bookmarks";
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
    const body = JSON.stringify({ userId, propertyId: id });
  
    try {
      const res = await fetch(url, {
        method: isBookmarked ? "DELETE" : "POST",
        headers,
        body,
      });
  
      if (res.ok) {
        setIsBookmarked(!isBookmarked);
      } else {
        const errorData = await res.json();
        // Gracefully handle the case where it's already bookmarked
        if (res.status === 409 && errorData.message === "Property already bookmarked") {
          setIsBookmarked(true);
        } else {
          console.error("Bookmark error:", errorData.message);
        }
      }
    } catch (err) {
      console.error("Bookmark toggle error:", err);
    }
  };
  
  
  
  

  if (loading) return <p className="text-center py-10 text-lg">Loading...</p>;
  if (error || !property) return <p className="text-red-500 text-center py-10">{error || "Property not found"}</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold text-gray-800">{property.title}</h1>
        <div className="flex space-x-3">
          <button onClick={handleBookmark} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            {isBookmarked ? <BookmarkCheck className="h-6 w-6 text-primary" /> : <Bookmark className="h-6 w-6 text-gray-500" />}
          </button>
        </div>
      </div>

      <div className="w-full mb-6 rounded-xl overflow-hidden shadow-lg">
        <img
          src={
            property.image_url
              ? property.image_url.startsWith("http")
                ? property.image_url
                : `http://localhost:5001${property.image_url}`
              : "/placeholder.jpg"
          }
          alt={property.title}
          className="w-full h-96 object-cover"
        />
      </div>


      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <div className="space-y-2">
          <p><strong>📍 Location:</strong> {property.location}</p>
          <p><strong>🏠 Type:</strong> {property.type}</p>
          <p><strong>💲 Price:</strong> ${property.price.toLocaleString()}</p>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold mb-2 text-gray-700">Description</h2>
          <p className="text-gray-600 leading-relaxed">{property.description}</p>
        </div>
      </div>

      <Tabs defaultValue="amenities" className="mb-10">
        <TabsList className="w-full bg-white mb-4">
          <TabsTrigger value="amenities" className="flex-1">Amenities</TabsTrigger>
          <TabsTrigger value="map" className="flex-1">Map</TabsTrigger>
        </TabsList>

        <TabsContent value="amenities" className="bg-white p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-[#0d263b]">Nearby Amenities</h2>
            {amenitiesLoading ? (
              <div className="text-center py-4">Loading amenities...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Schools */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg text-[#0d263b]">Schools</h3>
                  <ul className="space-y-2">
                    {amenities.schools.map(school => (
                      <li key={school.id} className="flex items-center space-x-2">
        
                        <span>{school.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Food Places */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg text-[#0d263b]">Food Places</h3>
                  <ul className="space-y-2">
                    {amenities.foodPlaces.map(food => (
                      <li key={food.id} className="flex items-center space-x-2">

                        <span>{food.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Transport */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg text-[#0d263b]">Transport</h3>
                  <ul className="space-y-2">
                    {[...amenities.busStops, ...(amenities.mrtStations || [])].map(transport => (
                      <li key={transport.id} className="flex items-center space-x-2">
                        
                        <span>{transport.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="map" className="bg-white p-6 rounded-lg h-[600px]">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Map Location</h2>
          <div className="h-[500px]">
            <Map
              properties={[property]}
              amenities={[
                ...amenities.schools,
                ...amenities.foodPlaces,
                ...amenities.busStops,
                ...(amenities.mrtStations || []),
              ]}
              center={{ lat: property.latitude, lon: property.longitude }}
              zoom={15}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}