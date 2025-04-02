"use client";
import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, Search } from "lucide-react";
import PropertyCard from "@/components/property-card";
import Image from "next/image";
import dynamic from "next/dynamic";

// Import the dynamic map component
const Map = dynamic(() => import("@/app/map/Map"), { ssr: false });

export default function ExplorePage() {
  // Sample property data with coordinates
  const properties = [
    {
      id: 1,
      title: "Pearl St, 98, 121 Pearl St, Apt 4",
      location: "New York, NY",
      price: 2800000,
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1400,
      lat: 40.7064,
      lon: -74.0087,
    },
    {
      id: 2,
      title: "Madison Ave, Apt 4B",
      location: "New York, NY",
      price: 1950000,
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1200,
      lat: 40.7736,
      lon: -73.9649,
    },
    {
      id: 3,
      title: "Park Ave, Apt 7C",
      location: "New York, NY",
      price: 3200000,
      bedrooms: 4,
      bathrooms: 3,
      sqft: 1800,
      lat: 40.7648,
      lon: -73.9734,
    },
    {
      id: 4,
      title: "5th Ave, Penthouse",
      location: "New York, NY",
      price: 5500000,
      bedrooms: 5,
      bathrooms: 4,
      sqft: 2500,
      lat: 40.7750,
      lon: -73.9632,
    },
  ];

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
            Bus Stops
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
                    Location: {amenity.lat.toFixed(4)}, {amenity.lon.toFixed(4)}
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
}
