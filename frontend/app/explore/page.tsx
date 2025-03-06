
"use client";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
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

  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProperties, setFilteredProperties] = useState(properties);
  
  const handleSearch = () => {
    const query = searchQuery.toLowerCase();
    const filtered = properties.filter(property => property.title.toLowerCase().includes(query));
    setFilteredProperties(filtered);
  };

  return (
    <main className="container mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold text-[#0d263b] mb-6">Explore Estates</h1>

    {/* Search Section */}
    <div className="bg-white rounded-lg p-4 mb-6">
      <div className="flex gap-2 mb-4">
        <Input placeholder="Search location..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="flex-1" />
        <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90" onClick={handleSearch}>Search</Button>
      </div>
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
            <Map properties={filteredProperties} />
          </div>

          {/* Property List Section - Takes 1/3 of the space */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-[#0d263b]">Properties</h2>
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {filteredProperties.length === 0 ? (
                <p className="text-gray-500">No properties found.</p>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex bg-white p-4 rounded-lg">
            <div className="mr-4 h-20 w-20 overflow-hidden rounded-lg">
              <Image
                src="/placeholder.svg?height=80&width=80"
                alt="Pool"
                width={80}
                height={80}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-medium text-[#0d263b] mb-1">Pool</h3>
              <p className="text-sm text-[#7c8893]">Swimming Complex</p>
              <p className="text-sm text-[#7c8893] mt-2">
                Enjoy a refreshing swim in our Olympic-sized swimming pool, perfect for exercise or relaxation.
              </p>
            </div>
          </div>
          <div className="flex bg-white p-4 rounded-lg">
            <div className="mr-4 h-20 w-20 overflow-hidden rounded-lg">
              <Image
                src="/placeholder.svg?height=80&width=80"
                alt="Gym"
                width={80}
                height={80}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-medium text-[#0d263b] mb-1">Gym</h3>
              <p className="text-sm text-[#7c8893]">Fitness Complex</p>
              <p className="text-sm text-[#7c8893] mt-2">
                State-of-the-art fitness center with modern equipment and personal training options available.
              </p>
            </div>
          </div>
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
  )
}

