"use client";
import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
<<<<<<< HEAD
import { MapPin, Search } from "lucide-react";
import PropertyCard from "@/components/property-card";
import Image from "next/image";
=======
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
import dynamic from "next/dynamic";

// Import the dynamic map component
const Map = dynamic(() => import("@/app/map/Map"), { ssr: false });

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

<<<<<<< HEAD
  // Sample amenity data with coordinates
  const amenities = {
    schools: [
      { id: 1, name: "PS 234 Independence School", lat: 40.7160, lon: -74.0086 },
      { id: 2, name: "Stuyvesant High School", lat: 40.7179, lon: -74.0143 },
      { id: 3, name: "Columbia University", lat: 40.8075, lon: -73.9626 },
    ],
    foodPlaces: [
      { id: 1, name: "Eataly Downtown", lat: 40.7100, lon: -74.0110 },
      { id: 2, name: "Shake Shack", lat: 40.7412, lon: -73.9880 },
      { id: 3, name: "Le Bernardin", lat: 40.7615, lon: -73.9815 },
    ],
    busStops: [
      { id: 1, name: "Fulton St & Broadway", lat: 40.7108, lon: -74.0091 },
      { id: 2, name: "Park Ave & E 42nd St", lat: 40.7511, lon: -73.9774 },
      { id: 3, name: "8th Ave & W 34th St", lat: 40.7518, lon: -73.9935 },
    ],
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProperties, setFilteredProperties] = useState(properties);
  const [activeAmenities, setActiveAmenities] = useState({
    schools: false,
    foodPlaces: false,
    busStops: false,
  });
  const [displayedAmenities, setDisplayedAmenities] = useState([]);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [mapCenter, setMapCenter] = useState(null);
  const [searchError, setSearchError] = useState("");

  // Geocode an address to coordinates using Nominatim API
  const geocodeAddress = async (address: string | number | boolean) => {
    if (!address.trim()) return;
    
    setIsGeocoding(true);
    setSearchError("");
    
    try {
      // Use the Nominatim API with proper parameters
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1&addressdetails=1`,
        {
          headers: {
            'Accept': 'application/json',
            'User-Agent': 'PropertyExplorer/1.0' // It's good practice to include a User-Agent
          }
        }
      );
      
      if (!response.ok) {
        throw new Error(`Geocoding request failed with status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data && data.length > 0) {
        const result = data[0];
        // Center the map on the found coordinates
        setMapCenter({
          lat: parseFloat(result.lat),
          lon: parseFloat(result.lon)
        });
        
        // Filter properties based on proximity to the searched location
        // This is a simple implementation - you might want to add more sophisticated filtering
        const filtered = properties.filter(property => {
          // Calculate distance (this is a simplified distance calculation)
          const latDiff = Math.abs(property.lat - parseFloat(result.lat));
          const lonDiff = Math.abs(property.lon - parseFloat(result.lon));
          
          // Return properties within a certain range (approximately 5km)
          return (latDiff < 0.05) && (lonDiff < 0.05);
        });
        
        setFilteredProperties(filtered.length > 0 ? filtered : properties);
        return true;
      } else {
        setSearchError("Location not found. Please try a different search.");
        return false;
      }
    } catch (error) {
      console.error("Geocoding error:", error);
      setSearchError("An error occurred while searching. Please try again.");
      return false;
    } finally {
      setIsGeocoding(false);
    }
  };

  // Handle search function
  const handleSearch = async () => {
    if (searchQuery.trim()) {
      const success = await geocodeAddress(searchQuery);
      if (!success) {
        // If geocoding fails, fall back to text matching
        const query = searchQuery.toLowerCase();
        const filtered = properties.filter(property => property.title.toLowerCase().includes(query));
        setFilteredProperties(filtered);
      }
    } else {
      // If search is empty, reset to all properties
      setFilteredProperties(properties);
      setMapCenter(null);
    }
  };

  // Toggle amenity visibility
  const toggleAmenity = (amenityType: string) => {
    const newActiveAmenities = {
      ...activeAmenities,
      [amenityType]: !activeAmenities[amenityType],
    };
    setActiveAmenities(newActiveAmenities);
    
    // Update displayed amenities based on active buttons
    let newDisplayedAmenities: any[] | ((prevState: never[]) => never[]) = [];
    if (newActiveAmenities.schools) {
      newDisplayedAmenities = [...newDisplayedAmenities, ...amenities.schools.map(item => ({...item, type: 'school'}))];
    }
    if (newActiveAmenities.foodPlaces) {
      newDisplayedAmenities = [...newDisplayedAmenities, ...amenities.foodPlaces.map(item => ({...item, type: 'food'}))];
    }
    if (newActiveAmenities.busStops) {
      newDisplayedAmenities = [...newDisplayedAmenities, ...amenities.busStops.map(item => ({...item, type: 'bus'}))];
    }
    setDisplayedAmenities(newDisplayedAmenities);
=======
interface Amenity {
  id: string | number;
  name: string;
  lat: number;
  lon: number;
  type?: 'school' | 'food' | 'bus';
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
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
  };
  geometry: {
    coordinates: number[][][];
  };
}

// Property Card Component
const PropertyCard = ({ 
  title, 
  location, 
  price, 
  bedrooms = 0, 
  bathrooms = 0, 
  sqft = 0 
}: {
  title: string;
  location: string;
  price: number;
  bedrooms?: number;
  bathrooms?: number;
  sqft?: number;
}) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100">
      <div className="h-48 bg-gray-200 relative">
        {/* Placeholder for property image */}
        <div className="absolute bottom-2 right-2 bg-[#0061e0] text-white px-2 py-1 rounded text-sm font-medium">
          ${price.toLocaleString()}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-medium text-lg text-[#0d263b] mb-1">{title}</h3>
        <p className="text-[#7c8893] text-sm mb-3">{location}</p>
        <div className="flex text-sm text-[#7c8893] justify-between">
          <span>{bedrooms} Beds</span>
          <span>{bathrooms} Baths</span>
          <span>{sqft} sqft</span>
        </div>
      </div>
    </div>
  );
};

export default function ExplorePage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [amenities, setAmenities] = useState<Amenities>({
    schools: [],
    foodPlaces: [],
    busStops: [],
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [activeAmenities, setActiveAmenities] = useState({
    schools: false,
    foodPlaces: false,
    busStops: false,
  });
  
  const [displayedAmenities, setDisplayedAmenities] = useState<Amenity[]>([]);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [mapCenter, setMapCenter] = useState({ lat: 1.2800, lon: 103.8545 }); // Object format

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("http://localhost:5001/api/properties");
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Fetched properties:", data);

        if (Array.isArray(data)) {
          setProperties(data);
          setFilteredProperties(data);
        } else {
          throw new Error("Invalid response format");
        }
      } catch (error) {
        console.error("Error fetching properties:", error);
        setError("Failed to load properties. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  const handleSearch = () => {
    setIsGeocoding(true);
    setSearchError("");

    try {
      if (!searchQuery.trim()) {
        setFilteredProperties(properties);
        setIsGeocoding(false);
        return;
      }

      const results = properties.filter((property) =>
        property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.price.toString().includes(searchQuery) ||
        property.bedrooms?.toString() === searchQuery ||
        property.bathrooms?.toString() === searchQuery
      );

      setFilteredProperties(results);
      if (results.length === 0) setSearchError("No matching properties found.");
    } catch (error) {
      console.error("Search error:", error);
      setSearchError("Error processing search.");
    } finally {
      setIsGeocoding(false);
    }
  };
  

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

      const foodPlaces = hawkerData?.features?.map((feature: Feature, index: number) => ({
        id: index + 1,
        name:
          feature.properties.Description.match(/<th>NAME<\/th>\s*<td>(.*?)<\/td>/)?.[1] ||
          "Unknown Hawker Centre",
        lat: feature.geometry.coordinates[1], // Adjusted coordinates
        lon: feature.geometry.coordinates[0],
      }));

      setAmenities((prev) => ({ ...prev, foodPlaces })); // Update state correctly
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
        // Get the first coordinate point, regardless of nesting
        try {
          // For Polygon geometries, the first point is at coordinates[0][0]
          const firstPoint = feature.geometry.coordinates[0][0];
          
          // Ensure we have a valid coordinate
          if (!Array.isArray(firstPoint) || firstPoint.length < 2) {
            console.warn("Skipping invalid school (missing proper coordinates):", feature);
            return null;
          }
          
          return {
            id: index + 1,
            name: feature.properties.Description.match(/<th>SITENAME<\/th>\s*<td>(.*?)<\/td>/)?.[1] || "Unknown School",
            lon: firstPoint[0], // First value is longitude
            lat: firstPoint[1], // Second value is latitude
          };
        } catch (error) {
          console.warn("Error processing school:", error, feature);
          return null;
        }
      }).filter(Boolean); // Remove null entries
  
      setAmenities((prev) => ({ ...prev, schools }));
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
  
          return {
            id: `bus-${index}`,
            name,
            lat,
            lon,
          };
        })
        .filter(Boolean);
  
      // Process MRT stations
      const mrtStations = (mrtData.result?.records || [])
        .map((record: { latitude: string; longitude: string; station_name: string; }, index: number) => {
          const lat = parseFloat(record.latitude);
          const lon = parseFloat(record.longitude);
          const name = record.station_name || `MRT Station ${index}`;
          if (isNaN(lat) || isNaN(lon)) return null;
  
          return {
            id: `mrt-${index}`,
            name,
            lat,
            lon,
          };
        })
        .filter(Boolean);
  
      console.log("Parsed Bus Stops:", busStops);
      console.log("Parsed MRT Stations:", mrtStations);
  
      setAmenities((prev) => ({
        ...prev,
        busStops,
        mrtStations,
      }));
    } catch (error) {
      console.error("Error fetching bus stops and MRT stations:", error);
    }
  }
  
  
  
  
  
  // Initialize fetch of data
  useEffect(() => {
    fetchSchoolZones(); 
    fetchHawkerCentres(); 
    fetchBusStopsAndMRT();
  }, []);

  // Toggle amenity visibility


// Haversine formula to calculate the distance between two points (lat, lon)
const [distanceRange, setDistanceRange] = useState(5); // Default: 5km
const isNearby = (amenity: Amenity) => {
  return properties.some((property) => {
    return getDistance(property.latitude, property.longitude, amenity.lat, amenity.lon) <= distanceRange;
  });
};


function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  // Earth's radius in kilometers
  const R = 6371;
  
  // Convert degrees to radians
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  
  // Convert latitude to radians
  const lat1Rad = lat1 * Math.PI / 180;
  const lat2Rad = lat2 * Math.PI / 180;
  
  // Haversine formula
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.sin(dLon/2) * Math.sin(dLon/2) * Math.cos(lat1Rad) * Math.cos(lat2Rad);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c;
  
  return distance; // Returns distance in kilometers
}

const toggleAmenity = (amenityType: keyof typeof activeAmenities) => {
  console.log("Toggle amenity called for:", amenityType);
  const newActiveAmenities = {
    ...activeAmenities,
    [amenityType]: !activeAmenities[amenityType],
  };
  setActiveAmenities(newActiveAmenities);

  let newDisplayedAmenities: Amenity[] = [];
  console.log("Current amenities state:", amenities);
  console.log("Current properties:", properties);

  if (newActiveAmenities.schools) {
    const nearbySchools = amenities.schools.filter(isNearby);
    console.log("Nearby schools:", nearbySchools);
    newDisplayedAmenities = [
      ...newDisplayedAmenities,
      ...nearbySchools.map((item) => ({ ...item, type: "school" as const })),
    ];
  }
  if (newActiveAmenities.foodPlaces) {
    const nearbyFood = amenities.foodPlaces.filter(isNearby);
    console.log("Nearby food places:", nearbyFood);
    newDisplayedAmenities = [
      ...newDisplayedAmenities,
      ...nearbyFood.map((item) => ({ ...item, type: "food" as const })),
    ];
  }
  if (newActiveAmenities.busStops) {
    const nearbyBusStops = amenities.busStops.filter(isNearby);
    console.log("Nearby bus stops:", nearbyBusStops);
    newDisplayedAmenities = [
      ...newDisplayedAmenities,
      ...nearbyBusStops.map((item) => ({ ...item, type: "bus" as const })),
    ];
  }

  console.log("Final displayed amenities:", newDisplayedAmenities);
  setDisplayedAmenities(newDisplayedAmenities);
};


  
  

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-[#0d263b] mb-6">Explore Estates</h1>

      {/* Search Section */}
      <div className="bg-white rounded-lg p-4 mb-6">
        <div className="flex gap-2 mb-4">
          <Input 
            placeholder="Search by address or location..." 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} 
            className="flex-1" 
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <Button 
            className="bg-[#0061e0] hover:bg-[#0061e0]/90" 
            onClick={handleSearch}
            disabled={isGeocoding}
          >
            {isGeocoding ? 'Searching...' : 'Search'}
          </Button>
        </div>
        {searchError && <p className="text-red-500 text-sm">{searchError}</p>}
      </div>

      <Tabs defaultValue="map" className="mb-8">
        <TabsList className="w-full bg-white mb-6">
          <TabsTrigger value="map" className="flex-1">Map View</TabsTrigger>
          <TabsTrigger value="list" className="flex-1">List View</TabsTrigger>
        </TabsList>

        {/* Map Section */}
        <TabsContent value="map" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map Section - Takes 2/3 of the space */}
            <div className="lg:col-span-2 bg-white rounded-lg overflow-hidden h-[500px] relative">
              <Map 
                properties={filteredProperties} 
                amenities={displayedAmenities} 
                center={mapCenter}
              />
            </div>

            {/* Property List Section - Takes 1/3 of the space */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-[#0d263b]">Properties</h2>
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {filteredProperties.length === 0 ? (
                  <p className="text-gray-500">No properties found in this area.</p>
                ) : (
                  filteredProperties.map((property) => (
                    <PropertyCard key={property.id} {...property} />
                  ))
                )}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* List Section */}
        <TabsContent value="list" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProperties.length === 0 ? (
              <p className="text-gray-500">No properties found.</p>
            ) : (
              filteredProperties.map((property) => (
                <PropertyCard key={property.id} {...property} />
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* Amenities Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-[#0d263b] mb-6">Amenities</h2>
<<<<<<< HEAD
=======
        <div className="mb-4">
          <label htmlFor="distance" className="block text-gray-700 font-medium">
            Select Distance Range: {distanceRange} km
          </label>
          <input
            type="range"
            id="distance"
            min="1"
            max="10"
            step="1"
            value={distanceRange}
            onChange={(e) => {
              const newDistance = Number(e.target.value);
              setDistanceRange(newDistance);

              // Reset amenities selection when distance changes
              setActiveAmenities({
                schools: false,
                foodPlaces: false,
                busStops: false,
              });

              // Clear displayed amenities
              setDisplayedAmenities([]);
            }}
            className="w-full mt-2"
          />
        </div>


>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
        <div className="flex flex-wrap gap-4 mb-6">
          <Button 
            className={`${activeAmenities.schools ? 'bg-[#0061e0]' : 'bg-gray-200 text-gray-800'} hover:bg-[#0061e0]/90`}
            onClick={() => toggleAmenity('schools')}
          >
            Schools
          </Button>
          <Button 
            className={`${activeAmenities.foodPlaces ? 'bg-[#0061e0]' : 'bg-gray-200 text-gray-800'} hover:bg-[#0061e0]/90`}
            onClick={() => toggleAmenity('foodPlaces')}
          >
            Food Places
          </Button>
          <Button 
            className={`${activeAmenities.busStops ? 'bg-[#0061e0]' : 'bg-gray-200 text-gray-800'} hover:bg-[#0061e0]/90`}
            onClick={() => toggleAmenity('busStops')}
          >
<<<<<<< HEAD
            Bus Stops
=======
            Bus & Mrt
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
          </Button>
        </div>
        
        {/* Amenity listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedAmenities.length > 0 ? (
            displayedAmenities.map((amenity) => (
              <div key={`${amenity.type}-${amenity.id}`} className="flex bg-white p-4 rounded-lg">
                <div className="mr-4 h-16 w-16 flex items-center justify-center rounded-lg bg-[#f5f5f5]">
                  {amenity.type === 'school' && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#0061e0]">
                      <path d="m2 22 10-8 10 8"/>
                      <path d="M4 15v-3a8 8 0 0 1 16 0v3"/>
                    </svg>
                  )}
                  {amenity.type === 'food' && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#0061e0]">
                      <path d="M7 11v9"/>
                      <path d="M17 11v9"/>
                      <path d="M7 15a5 5 0 0 1 10 0"/>
                      <path d="M17 5c0-1.7-1.3-3-3-3h-4C8.3 2 7 3.3 7 5"/>
                    </svg>
                  )}
                  {amenity.type === 'bus' && (
<<<<<<< HEAD
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="text-[#0061e0]"
                >
                  <path d="M19 17h2l.64-2.54a6 6 0 0 0 0-2.92L21 9h-2"/>
                  <path d="M3 17h2l.64-2.54a6 6 0 0 0 0-2.92L5 9H3"/>
                  <path d="M8 17h8"/>
                  <path d="M15 17v-2a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v2"/>
                  <path d="M5 19v-2"/>
                  <path d="M19 19v-2"/>
                </svg>
              )}

=======
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className="text-[#0061e0]"
                    >
                      <path d="M19 17h2l.64-2.54a6 6 0 0 0 0-2.92L21 9h-2"/>
                      <path d="M3 17h2l.64-2.54a6 6 0 0 0 0-2.92L5 9H3"/>
                      <path d="M8 17h8"/>
                      <path d="M15 17v-2a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v2"/>
                      <path d="M5 19v-2"/>
                      <path d="M19 19v-2"/>
                    </svg>
                  )}
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
                </div>
                <div>
                  <h3 className="font-medium text-[#0d263b] mb-1">{amenity.name}</h3>
                  <p className="text-sm text-[#7c8893]">
                    {amenity.type === 'school' && 'Educational Institution'}
                    {amenity.type === 'food' && 'Food & Dining'}
                    {amenity.type === 'bus' && 'Public Transportation'}
                  </p>
                  <p className="text-sm text-[#7c8893] mt-2">
<<<<<<< HEAD
                    Location: {amenity.lat.toFixed(4)}, {amenity.lon.toFixed(4)}
=======
                    Location: {typeof amenity.lat === 'number' ? amenity.lat.toFixed(4) : 'N/A'}, 
                    {typeof amenity.lon === 'number' ? amenity.lon.toFixed(4) : 'N/A'}
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full">
              <p className="text-gray-500">Select an amenity type to see nearby locations.</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Properties */}
      <section>
        <h2 className="text-2xl font-bold text-[#0d263b] mb-6">Featured Properties</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((property) => (
            <PropertyCard town={""} description={""} image_url={""} type={""} key={property.id} {...property} />
          ))}
        </div>
      </section>
    </main>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
