"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Heart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

// Import the Map component dynamically to avoid SSR issues
const Map = dynamic(() => import("@/app/map/Map"), { ssr: false });

interface Amenity {
  id: string | number;
  name: string;
  lat: number;
  lon: number;
  type?: 'school' | 'food' | 'bus' | 'mrt';
}

interface Amenities {
  schools: Amenity[];
  foodPlaces: Amenity[];
  busStops: Amenity[];
  mrtStations?: Amenity[];
}

interface Feature {
  properties: {
    Description: string;
  }
  Description: string
  geometry: {
    coordinates: number[] | number[][] | number[][][];
  }
  coordinates?: number[] | number[][] | number[][][]
}

// Function to calculate distance between two points using Haversine formula
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // Distance in kilometers
}

// Function to filter amenities within radius
function filterByDistance(
  amenities: Array<{ lat: number; lon: number } & Record<string, any>>,
  propertyLat: number,
  propertyLon: number,
  radiusKm: number = 5
): typeof amenities {
  return amenities.filter(amenity => 
    calculateDistance(propertyLat, propertyLon, amenity.lat, amenity.lon) <= radiusKm
  );
}

export default function PropertyDetailPage({ params }: { params?: { id?: string } }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const propertyId = params?.id ?? searchParams.get("id");
  const [property, setProperty] = useState<any>(null);
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [amenities, setAmenities] = useState<Amenities>({
    schools: [],
    foodPlaces: [],
    busStops: [],
    mrtStations: []
  });
  const [amenitiesLoading, setAmenitiesLoading] = useState(false);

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
        // Swap coordinates for food places as they might be in [lon, lat] format
        // Extract coordinates safely handling different possible formats
        let finalCoords: number[] = [];
        const coords = feature.geometry.coordinates;
        
        if (Array.isArray(coords)) {
          if (coords.length === 2 && typeof coords[0] === 'number' && typeof coords[1] === 'number') {
            finalCoords = coords as number[];
          } else if (Array.isArray(coords[0])) {
            if (Array.isArray(coords[0][0])) {
              finalCoords = (coords[0][0] as number[]);
            } else {
              finalCoords = (coords[0] as number[]);
            }
          }
        }
        
        // Skip if we don't have valid coordinates
        if (!finalCoords || finalCoords.length < 2 || 
            typeof finalCoords[0] !== 'number' || 
            typeof finalCoords[1] !== 'number') {
          return null;
        }
        
        const lon = finalCoords[0];
        const lat = finalCoords[1];
        
        // Only include if within 5km radius
        if (property && typeof property.latitude === 'number' && 
            typeof property.longitude === 'number') {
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

  // Fetch property details
  useEffect(() => {
    const fetchProperty = async () => {
      if (!propertyId) {
        console.error("Property ID is undefined.");
        setLoading(false);
        setError("Invalid property ID.");
        return;
      }

      // Fetch property details
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`http://localhost:5001/api/properties/${propertyId}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Fetched property details:", data);

        if (data) {
          setProperty(data);
        } else {
          throw new Error("Invalid response format");
        }
      } catch (error) {
        console.error("Error fetching property details:", error);
        setError("Failed to load property details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(storedFavorites);

    fetchProperty();
  }, [propertyId]); // Only rerun when propertyId changes

  const isFavorited = favorites.some((fav) => fav.id === property?.id);

  const toggleFavorite = () => {
    setFavorites((prevFavorites) => {
      let updatedFavorites;
      if (isFavorited) {
        updatedFavorites = prevFavorites.filter((fav) => fav.id !== property?.id);
      } else {
        updatedFavorites = [...prevFavorites, property];
      }
      
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      return updatedFavorites;
    });
  };

  const handleReviewRedirect = () => {
    console.log("Navigating to:", `/submit_review?propertyId=${property.id}`);
    router.push(`/submit_review?propertyId=${property.id}`);
  };

  if (loading) {
    return <div className="text-center py-10">Loading property details...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">{error}</div>;
  }

  if (!property) {
    return <div className="text-center py-10 text-red-500">Property not found.</div>;
  }

  return (
    <div className="min-h-screen bg-[#f4f9ff]">
      <main className="container mx-auto px-4 py-6">
        <Link href="/discover" className="inline-flex items-center text-[#0061e0] mb-6">
          <ArrowLeft size={16} className="mr-1" />
          Back to listings
        </Link>

        {/* Property Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#0d263b]">{property.title}</h1>
          <div className="flex items-center mt-1 text-[#7c8893]">
            <MapPin size={16} className="mr-1" />
            <span className="text-sm">{property.location}</span>
          </div>
        </div>

        {/* Property Image */}
        <div className="relative mb-8 rounded-lg overflow-hidden">
          <Image src={property.image || "/placeholder.svg"} alt="Property" width={800} height={400} className="w-full object-cover rounded-lg" />
        </div>

        {/* Favorite Button */}
        <div className="absolute top-4 right-4 flex space-x-2">
          <Button onClick={toggleFavorite} size="icon" variant="secondary" className="bg-white/80 hover:bg-white rounded-full h-10 w-10">
            <motion.div whileTap={{ scale: 1.7 }} transition={{ type: "spring", stiffness: 300 }}>
              <Heart size={120} color={isFavorited ? "red" : "gray"} fill={isFavorited ? "red" : "none"} />
            </motion.div>
          </Button>
        </div>

        {/* Property Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-xl font-bold text-[#0d263b]">{property.town}</div>
            <div className="text-sm text-[#7c8893]">Town</div>
          </div>
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-xl font-bold text-[#0d263b]">{property.type}</div>
            <div className="text-sm text-[#7c8893]">Type</div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="details" className="mb-8">
          <TabsList className="w-full bg-white mb-4">
            <TabsTrigger value="details" className="flex-1">
              Details
            </TabsTrigger>
            <TabsTrigger value="amenities" className="flex-1">
              Amenities
            </TabsTrigger>
            <TabsTrigger value="map" className="flex-1">
              Map
            </TabsTrigger>
          </TabsList>
          <TabsContent value="details" className="bg-white p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-[#0d263b]">Property Details</h2>
            <p className="text-[#7c8893] mb-4">{property.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div>
                <h3 className="font-medium mb-2">Property Features</h3>
                <ul className="space-y-1 text-[#7c8893]">
                  <li>Central air conditioning</li>
                  <li>In-unit laundry</li>
                  <li>Hardwood floors</li>
                  <li>Stainless steel appliances</li>
                  <li>Walk-in closets</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium mb-2">Building Features</h3>
                <ul className="space-y-1 text-[#7c8893]">
                  <li>Doorman</li>
                  <li>Elevator</li>
                  <li>Fitness center</li>
                  <li>Roof deck</li>
                  <li>Package room</li>
                </ul>
              </div>
            </div>
            <div className="flex gap-4">
              <Link href={`/interested/${property.id}`}>
                <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90">I'm Interested</Button>
              </Link>
              <Link href="/bookmarked">
                <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90">Bookmarked</Button>
              </Link>
            </div>
          </TabsContent>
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
                        <Image src="/school.png" width={20} height={20} alt="School icon" />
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
                        <Image src="/food.png" width={20} height={20} alt="Food icon" />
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
                        <Image 
                          src={transport.type === 'bus' ? "/bus.png" : "/mrt.png"} 
                          width={20} 
                          height={20} 
                          alt={transport.type === 'bus' ? "Bus icon" : "MRT icon"} 
                        />
                        <span>{transport.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </TabsContent>
          <TabsContent value="map" className="bg-white p-6 rounded-lg h-[600px]">
            <h2 className="text-xl font-semibold mb-4 text-[#0d263b]">Location & Nearby Amenities</h2>
            {property && (
              <div className="h-[500px]">
                <Map 
                  properties={[{
                    ...property,
                    latitude: property.latitude || 1.2800,
                    longitude: property.longitude || 103.8545
                  }]}
                  amenities={[
                    ...amenities.schools,
                    ...amenities.foodPlaces,
                    ...amenities.busStops,
                    ...(amenities.mrtStations || [])
                  ]}
                  center={{ 
                    lat: property.latitude || 1.2800, 
                    lon: property.longitude || 103.8545 
                  }}
                  zoom={15}
                />
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Review Button */}
        <Button onClick={handleReviewRedirect} className="bg-[#0061e0] hover:bg-[#0061e0]/90 mt-6">
          Leave a Review
        </Button>
      </main>
    </div>
  );
}
