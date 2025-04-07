"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PropertyCard from "@/components/property-card";
import { Search } from "lucide-react";

interface Property {
  id: number;
  title: string;
  location: string;
  town: string;
  price: number;
  description: string;
  image_url: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
}

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTown, setSelectedTown] = useState<string>("any");
  const [selectedType, setSelectedType] = useState<string>("any");
  const [selectedPriceMin, setSelectedPriceMin] = useState<string>("");
  const [selectedPriceMax, setSelectedPriceMax] = useState<string>("");
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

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

  const filteredProperties = properties.filter((property) => {
    return (
      (searchQuery === "" ||
        property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (selectedTown === "any" ||
        property.town.toLowerCase().includes(selectedTown.toLowerCase())) &&
      (selectedType === "any" || property.type === selectedType) &&
      (selectedPriceMin === "" ||
        property.price >= parseInt(selectedPriceMin)) &&
      (selectedPriceMax === "" || property.price <= parseInt(selectedPriceMax))
    );
  });

  // Get the current page's properties
  const indexOfLastProperty = currentPage * itemsPerPage;
  const indexOfFirstProperty = indexOfLastProperty - itemsPerPage;
  const currentProperties = filteredProperties.slice(indexOfFirstProperty, indexOfLastProperty);
  const totalPages = filteredProperties.length>0? Math.ceil(filteredProperties.length / itemsPerPage):1;

  // Pagination handlers
  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };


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
            <label className="text-sm font-medium mb-2 block">Town</label>
            <Select defaultValue="any" onValueChange={setSelectedTown}>
              <SelectTrigger>
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                {Array.from(
                  new Set(properties.map((property) => property.town))
                ).map((town) => (
                  <SelectItem key={town} value={town}>
                    {town}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Type</label>
          <Select defaultValue="any" onValueChange={setSelectedType}>
            <SelectTrigger>
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              {Array.from(
                new Set(properties.map((property) => property.type))
              ).map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Loading State */}
      {loading && <p className="text-center">Loading properties...</p>}

      {/* Error State */}
      {error && <p className="text-center text-red-500">{error}</p>}

      {/* Property List */}
      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {currentProperties.length > 0 ? (
            currentProperties.map((property) => (
              <PropertyCard 
                key={property.id} 
                {...property}
                bedrooms={property.bedrooms || 0}
                bathrooms={property.bathrooms || 0}
                sqft={property.sqft || 0}
              />
            ))
          ) : (
            <p className="text-center col-span-full">No properties found</p>
          )}
        </div>
      )}


      {/* Pagination */}
      <div className="mt-8 flex justify-center">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled={currentPage === 1} onClick={handlePrevious}>
            Previous
          </Button>

          {[...Array(totalPages)].map((_, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              className={currentPage === index + 1 ? "bg-primary text-white" : ""}
              onClick={() => handlePageClick(index + 1)}
            >
              {index + 1}
            </Button>
          ))}

          <Button variant="outline" size="sm" disabled={currentPage === totalPages} onClick={handleNext}>
            Next
          </Button>
        </div>
      </div>
    </main>
  );
}
