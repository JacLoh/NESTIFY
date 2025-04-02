"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PropertyCard from "@/components/property-card";
import { Home, Building, Landmark } from "lucide-react";

interface Property {
  id: number;
  title: string;
  location: string;
  town: string;
  price: number;
  description: string;
  image_url: string;
  type: string;
}

export default function HomePage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      setError(null);
      try {
<<<<<<< HEAD
        const response = await fetch("http://localhost:5000/api/properties");
=======
        const response = await fetch("http://localhost:5001/api/properties");
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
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

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-12 bg-white rounded-lg p-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-[#0d263b] mb-4">
          Your Property Choices,<br />All in One Page
        </h1>
        <div className="flex justify-center gap-8 mt-8">
          {[{ icon: Home, label: "Homes Matched", count: 358 },
            { icon: Building, label: "Properties Available", count: 68 },
            { icon: Landmark, label: "Estates", count: 14000 }].map((item, index) => (
            <div key={index} className="text-center">
              <div className="bg-[#f4f9ff] rounded-full w-24 h-24 flex flex-col items-center justify-center mx-auto mb-2">
                <item.icon className="h-8 w-8 text-[#0061e0] mb-1" />
                <span className="text-2xl font-bold text-[#0d263b]">{item.count}</span>
              </div>
              <span className="text-sm">{item.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center gap-4">
          {[{ href: "/discover", label: "Discover Properties" },
            { href: "/explore", label: "Explore Estates" },
            { href: "/bookmarked", label: "Bookmarked Properties" }].map((btn, index) => (
            <Link key={index} href={btn.href}>
              <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90">{btn.label}</Button>
            </Link>
          ))}
        </div>
      </section>
      
      {/* Featured Listings */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-[#0d263b] mb-6">Featured Listings</h2>
        <Tabs defaultValue="all">
          <TabsList className="w-full bg-white mb-6">
            {['all', 'sale', 'rent'].map((tab) => (
              <TabsTrigger key={tab} value={tab} className="flex-1 capitalize">
                {tab === "all" ? "All" : `For ${tab.charAt(0).toUpperCase() + tab.slice(1)}`}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value="all" className="mt-0">
            {loading && <p className="text-center">Loading properties...</p>}
            {error && <p className="text-center text-red-500">{error}</p>}
            {!loading && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {properties.length > 0 ? (
                  properties.map((property) => <PropertyCard key={property.id} {...property} />)
                ) : (
                  <p className="text-center col-span-full">No properties found</p>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </section>

      {/* Managing Finances Section */}
      <section className="mb-12 bg-white rounded-lg p-8">
        <h2 className="text-2xl font-bold text-[#0d263b] mb-6">Managing Finances</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/finance">
            <h3 className="text-lg font-semibold mb-2">Finance Management</h3>
            <p className="text-[#7c8893] mb-4">Manage your finances effectively</p>
            <Button variant="outline" className="w-full">Go to Finance Management</Button>
          </Link>
        </div>
      </section>


      
      {/* Call to Action */}
      <section className="bg-[#0d263b] text-white rounded-lg p-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Find Your Dream Home Today</h2>
        <p className="mb-6 max-w-2xl mx-auto">
          Browse thousands of properties, connect with agents, and find the perfect place to call home.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {[{ href: "/discover", label: "Browse Properties" },
            { href: "/contact", label: "Contact an Agent", variant: "outline", extraClasses: "border border-white text-white hover:bg-white/10" }].map((btn, index) => (
            <Link key={index} href={btn.href}>
              <Button className={btn.variant ? btn.extraClasses : "bg-[#0061e0] hover:bg-[#0061e0]/90 w-full sm:w-auto"}>
                {btn.label}
              </Button>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}