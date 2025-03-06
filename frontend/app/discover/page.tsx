"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PropertyCard from "@/components/property-card";
import { Search } from "lucide-react";

interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
}

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBedrooms, setSelectedBedrooms] = useState<string>("any");
  const [selectedBathrooms, setSelectedBathrooms] = useState<string>("any");
  const [selectedPriceMin, setSelectedPriceMin] = useState<string>("");
  const [selectedPriceMax, setSelectedPriceMax] = useState<string>("");

  const properties = [
    {
      id: 1,
      title: "Pearl St, 98, 121 Pearl St, Apt 4",
      location: "New York, NY",
      price: 2800000,
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1400,
    },
    {
      id: 2,
      title: "Madison Ave, Apt 4B",
      location: "New York, NY",
      price: 1950000,
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1200,
    },
    {
      id: 3,
      title: "Park Ave, Apt 7C",
      location: "New York, NY",
      price: 3200000,
      bedrooms: 4,
      bathrooms: 3,
      sqft: 1800,
    },
    {
      id: 4,
      title: "5th Ave, Penthouse",
      location: "New York, NY",
      price: 5500000,
      bedrooms: 5,
      bathrooms: 4,
      sqft: 2500,
    },
    {
      id: 5,
      title: "Broadway, Apt 12",
      location: "New York, NY",
      price: 3100000,
      bedrooms: 3,
      bathrooms: 3,
      sqft: 1600,
    },
    {
      id: 6,
      title: "Lexington Ave, Apt 8D",
      location: "New York, NY",
      price: 2400000,
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1300,
    },
    {
      id: 7,
      title: "Central Park West, Apt 3",
      location: "New York, NY",
      price: 4200000,
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2100,
    },
    {
      id: 8,
      title: "Wall Street, Apt 15B",
      location: "New York, NY",
      price: 1800000,
      bedrooms: 1,
      bathrooms: 1,
      sqft: 950,
    },
  ]

  const filteredProperties = properties.filter((property) => {
    return (
      (searchQuery === "" || property.title.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (selectedBedrooms === "any" || property.bedrooms >= parseInt(selectedBedrooms)) &&
      (selectedBathrooms === "any" || property.bathrooms >= parseInt(selectedBathrooms)) &&
      (selectedPriceMin === "" || property.price >= parseInt(selectedPriceMin)) &&
      (selectedPriceMax === "" || property.price <= parseInt(selectedPriceMax))
    );
  });

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-[#0d263b] mb-6">Discover Properties</h1>

      <div className="bg-white rounded-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Input
              placeholder="Search by location, property name..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <label className="text-sm font-medium mb-2 block">Price Range</label>
            <div className="flex items-center gap-4">
              <Input placeholder="Min" type="number" value={selectedPriceMin} onChange={(e) => setSelectedPriceMin(e.target.value)} className="w-full" />
              <span>-</span>
              <Input placeholder="Max" type="number" value={selectedPriceMax} onChange={(e) => setSelectedPriceMax(e.target.value)} className="w-full" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Bedrooms</label>
            <Select defaultValue="any" onValueChange={setSelectedBedrooms}>
              <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="1">1+</SelectItem>
                <SelectItem value="2">2+</SelectItem>
                <SelectItem value="3">3+</SelectItem>
                <SelectItem value="4">4+</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Bathrooms</label>
            <Select defaultValue="any" onValueChange={setSelectedBathrooms}>
              <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="1">1+</SelectItem>
                <SelectItem value="2">2+</SelectItem>
                <SelectItem value="3">3+</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProperties.length > 0 ? (
          filteredProperties.map((property) => <PropertyCard key={property.id} {...property} />)
        ) : (
          <p className="text-center col-span-full">No properties found</p>
        )}
      </div>


      {/* Pagination */}
      <div className="mt-8 flex justify-center">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" className="bg-primary text-white">
            1
          </Button>
          <Button variant="outline" size="sm">
            2
          </Button>
          <Button variant="outline" size="sm">
            3
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </main>
  )
}

