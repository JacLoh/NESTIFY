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

  // Fetch the property details
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    if (!token || !userId) {
      router.push("/login");
      return;
    }

    const fetchPropertyData = async () => {
      try {
        const [propertyRes, bookmarkRes] = await Promise.all([
          fetch(`http://localhost:5001/api/properties/${id}`),
          fetch(`http://localhost:5001/api/bookmarks/check/${userId}/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (!propertyRes.ok) throw new Error("Failed to fetch property.");
        const propertyData = await propertyRes.json();
        setProperty(propertyData);

        if (bookmarkRes.ok) {
          const bookmarkData = await bookmarkRes.json();
          setIsBookmarked(bookmarkData.isBookmarked);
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
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
  
      if (!token || !userId) {
        router.push("/login");
        return;
      }
  
      if (isBookmarked) {
        // Remove bookmark: Call the DELETE endpoint
        const response = await fetch("http://localhost:5000/api/bookmarks", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ userId, propertyId: id }),
        });
  
        if (!response.ok) {
          throw new Error("Failed to remove bookmark");
        }
  
        setIsBookmarked(false);
        // Update localStorage as fallback
        const bookmarkedProperties = JSON.parse(localStorage.getItem("bookmarkedProperties") || "[]");
        const updatedBookmarks = bookmarkedProperties.filter((propId: number) => propId !== Number(id));
        localStorage.setItem("bookmarkedProperties", JSON.stringify(updatedBookmarks));
      } else {
        // Add bookmark
        const response = await fetch("http://localhost:5000/api/bookmarks", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            userId,
            propertyId: id,
          }),
        });
  
        if (response.ok) {
          setIsBookmarked(true);
          // Update localStorage as fallback
          const bookmarkedProperties = JSON.parse(localStorage.getItem("bookmarkedProperties") || "[]");
          if (!bookmarkedProperties.includes(Number(id))) {
            bookmarkedProperties.push(Number(id));
            localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarkedProperties));
          }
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
      console.error("Error toggling bookmark:", error);
      // Fallback to localStorage if API fails
      const bookmarkedProperties = JSON.parse(localStorage.getItem("bookmarkedProperties") || "[]");
      if (isBookmarked) {
        const updatedBookmarks = bookmarkedProperties.filter((propId: number) => propId !== Number(id));
        localStorage.setItem("bookmarkedProperties", JSON.stringify(updatedBookmarks));
        setIsBookmarked(false);
      } else {
        if (!bookmarkedProperties.includes(Number(id))) {
          bookmarkedProperties.push(Number(id));
          localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarkedProperties));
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

    if (!token || !userId) return router.push("/login");

    if (isBookmarked) {
      setIsBookmarked(false);
      const bookmarks = JSON.parse(localStorage.getItem("bookmarkedProperties") || "[]");
      const updated = bookmarks.filter((pid: number) => pid !== Number(id));
      localStorage.setItem("bookmarkedProperties", JSON.stringify(updated));
    } else {
      const res = await fetch("http://localhost:5001/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ userId, propertyId: id }),
      });
      if (res.ok) {
        setIsBookmarked(true);
        const bookmarks = JSON.parse(localStorage.getItem("bookmarkedProperties") || "[]");
        if (!bookmarks.includes(Number(id))) {
          bookmarks.push(Number(id));
          localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarks));
        }
      }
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
        <img src={property.image_url} alt={property.title} className="w-full h-96 object-cover" />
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
