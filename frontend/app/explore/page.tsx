"use client";
import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
  sqft = 0,
  description,
  image_url,
  onClick,
  isSelected = false
}: {
  title: string;
  location: string;
  price: number;
  bedrooms?: number;
  bathrooms?: number;
  sqft?: number;
  description:string;
  image_url:string;
  onClick?: () => void;
  isSelected?: boolean;
}) => {
  // Format price with commas
  const formattedPrice = new Intl.NumberFormat("en-US", {
    currency: "SGD",
  }).format(price);
  return (
    <div 
      className={`
        bg-white rounded-lg overflow-hidden shadow-sm border 
        cursor-pointer hover:shadow-md transition-all duration-200
        ${isSelected ? 'border-[#0061e0] border-2 bg-blue-50' : 'border-gray-100'}
      `}
      onClick={onClick}
    >
      {/* Display the property image */}
      <div className="h-48 relative">
        <img 
          src={image_url}  // Set the image source to the image_url prop
          alt={title}
          className="w-full h-full object-cover"
        />
        {/* Placeholder for property image */}
        <div className={`
          absolute bottom-2 right-2 px-2 py-1 rounded text-sm font-medium
          ${isSelected ? 'bg-[#0061e0] text-white' : 'bg-[#0061e0] text-white'}
        `}>
          ${formattedPrice}
        </div>
      </div>
      <div className="p-4">
        <h3 className={`font-medium text-lg mb-1 ${isSelected ? 'text-[#0061e0]' : 'text-[#0d263b]'}`}>
          {title}
        </h3>
        <p className="text-[#7c8893] text-sm mb-3">{location}</p>
        <div className="flex text-sm text-[#7c8893] justify-between">
        <p className="text-[#7c8893] text-sm">{description}</p> {/* Assuming description is passed as a prop */}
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
  const [mapCenter, setMapCenter] = useState({ 
    lat: 1.2800, 
    lon: 103.8545,
    zoom: 12 // Default zoom level for Singapore
  });

  // Add new state for selected property
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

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
  if (!selectedProperty) {
    alert("Please select a property first to view nearby amenities.");
    return;
  }

  const newActiveAmenities = {
    ...activeAmenities,
    [amenityType]: !activeAmenities[amenityType],
  };
  setActiveAmenities(newActiveAmenities);

  // Clear all existing amenities first
  setDisplayedAmenities([]);

  // Rebuild the amenities array based on active types
  let newDisplayedAmenities: Amenity[] = [];

  Object.entries(newActiveAmenities).forEach(([type, isActive]) => {
    if (isActive) {
      const amenitiesOfType = amenities[type as keyof typeof amenities] || [];
      const nearbyAmenities = amenitiesOfType
        .filter(amenity => {
          const distance = getDistance(
            selectedProperty.latitude,
            selectedProperty.longitude,
            amenity.lat,
            amenity.lon
          );
          return distance <= distanceRange;
        })
        .map(item => {
          // Map the amenity type to the correct icon type
          let iconType: 'school' | 'food' | 'bus' | 'mrt';
          switch (type) {
            case 'schools':
              iconType = 'school';
              break;
            case 'foodPlaces':
              iconType = 'food';
              break;
            case 'busStops':
              iconType = 'bus';
              break;
            case 'mrtStations':
              iconType = 'mrt';
              break;
            default:
              iconType = 'school'; // fallback
          }
          return { ...item, type: iconType };
        });

      newDisplayedAmenities = [...newDisplayedAmenities, ...nearbyAmenities];
    }
  });

  setDisplayedAmenities(newDisplayedAmenities);
};

// Create a function to handle property selection
const handlePropertySelect = (property: Property) => {
  setSelectedProperty(property);
  setMapCenter({
    lat: property.latitude,
    lon: property.longitude,
    zoom: 15
  });
  
  // Clear all amenities when selecting a new property
  setDisplayedAmenities([]);
  setActiveAmenities({
    schools: false,
    foodPlaces: false,
    busStops: false,
  });
};

// Function to filter amenities based on selected property
const getFilteredAmenities = () => {
  if (!selectedProperty) return [];
  
  return displayedAmenities.filter(amenity => {
    // Calculate distance between property and amenity
    const distance = getDistance(
      selectedProperty.latitude,
      selectedProperty.longitude,
      amenity.lat,
      amenity.lon
    );
    // Only return amenities within the selected distance range
    return distance <= distanceRange;
  });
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
            <div className="lg:col-span-2 bg-white rounded-lg overflow-hidden h-[500px] relative">
              <Map 
                properties={selectedProperty ? [selectedProperty] : []} 
                amenities={selectedProperty ? getFilteredAmenities() : []} // Only show amenities if property is selected
                center={mapCenter}
                zoom={mapCenter.zoom}
              />
            </div>

            {/* Property List Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-[#0d263b]">Properties</h2>
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {filteredProperties.length === 0 ? (
                  <p className="text-gray-500">No properties found in this area.</p>
                ) : (
                  filteredProperties.map((property) => (
                    <PropertyCard 
                      key={property.id} 
                      {...property} 
                      onClick={() => handlePropertySelect(property)}
                      isSelected={selectedProperty?.id === property.id}
                    />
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
                <PropertyCard 
                  key={property.id} 
                  {...property} 
                  onClick={() => handlePropertySelect(property)}
                  isSelected={selectedProperty?.id === property.id}
                />
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* Amenities Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-[#0d263b] mb-6">Amenities</h2>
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
              // Clear displayed amenities and recompute with new distance
              setDisplayedAmenities([]);
              Object.entries(activeAmenities).forEach(([key, value]) => {
                if (value) {
                  toggleAmenity(key as keyof typeof activeAmenities);
                }
              });
            }}
            className="w-full mt-2"
          />
        </div>

        <div className="flex flex-wrap gap-4 mb-6">
          <Button 
            className={`${activeAmenities.schools ? 'bg-[#0061e0]' : 'bg-gray-200 text-gray-800'} hover:bg-[#0061e0]/90`}
            onClick={() => toggleAmenity('schools')}
            disabled={!selectedProperty}
          >
            Schools
          </Button>
          <Button 
            className={`${activeAmenities.foodPlaces ? 'bg-[#0061e0]' : 'bg-gray-200 text-gray-800'} hover:bg-[#0061e0]/90`}
            onClick={() => toggleAmenity('foodPlaces')}
            disabled={!selectedProperty}
          >
            Food Places
          </Button>
          <Button 
            className={`${activeAmenities.busStops ? 'bg-[#0061e0]' : 'bg-gray-200 text-gray-800'} hover:bg-[#0061e0]/90`}
            onClick={() => toggleAmenity('busStops')}
            disabled={!selectedProperty}
          >
            Bus & MRT
          </Button>
        </div>
        
        {/* Amenity listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {!selectedProperty ? (
            <div className="col-span-full">
              <p className="text-gray-500">Select a property to view nearby amenities.</p>
            </div>
          ) : displayedAmenities.length > 0 ? (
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
                </div>
                <div>
                  <h3 className="font-medium text-[#0d263b] mb-1">{amenity.name}</h3>
                  <p className="text-sm text-[#7c8893]">
                    {amenity.type === 'school' && 'Educational Institution'}
                    {amenity.type === 'food' && 'Food & Dining'}
                    {amenity.type === 'bus' && 'Public Transportation'}
                  </p>
                  <p className="text-sm text-[#7c8893] mt-2">
                    Distance: {getDistance(
                      selectedProperty.latitude,
                      selectedProperty.longitude,
                      amenity.lat,
                      amenity.lon
                    ).toFixed(2)} km
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full">
              <p className="text-gray-500">No amenities found within {distanceRange}km of the selected property.</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Properties */}
      <section>
        <h2 className="text-2xl font-bold text-[#0d263b] mb-6">Featured Properties</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>
      </section>
    </main>
  );
}