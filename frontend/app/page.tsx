"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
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
  latitude: number;
  longitude: number;
}

export default function HomePage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchProperties = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/properties", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setProperties(data);
      } catch (err) {
        setError("Failed to load properties. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [router]);

  if (loading) return <p>Loading properties...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <main className="container mx-auto px-4 py-8">
      <section className="mb-12 bg-white rounded-lg p-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-[#0d263b] mb-4">
          Your Property Choices,<br />All in One Page
        </h1>
        <div className="flex justify-center gap-8 mt-8">
          {[
            { icon: Home, label: "Homes Matched", count: 358 },
            { icon: Building, label: "Properties Available", count: 68 },
            { icon: Landmark, label: "Estates", count: 14000 },
          ].map((item, index) => (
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
          {[
            { href: "/discover", label: "Discover Properties" },
            { href: "/explore", label: "Explore Estates" },
            { href: "/bookmarked", label: "Bookmarked Properties" },
          ].map((btn, index) => (
            <Link key={index} href={btn.href}>
              <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90">
                {btn.label}
              </Button>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-[#0d263b] mb-6">Featured Listings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.length > 0 ? (
            properties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))
          ) : (
            <p className="text-center col-span-full">No properties found</p>
          )}
        </div>
      </section>

      <section className="bg-[#0d263b] text-white rounded-lg p-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Find Your Dream Home Today
        </h2>
        <p className="mb-6 max-w-2xl mx-auto">
          Browse thousands of properties, connect with agents, and find the perfect place to call home.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {[
            { href: "/discover", label: "Browse Properties" },
            {
              href: "/contact",
              label: "Contact an Agent",
              variant: "outline",
              extraClasses: "border border-white text-white hover:bg-white/10",
            },
          ].map((btn, index) => (
            <Link key={index} href={btn.href}>
              <Button
                className={
                  btn.variant
                    ? btn.extraClasses
                    : "bg-[#0061e0] hover:bg-[#0061e0]/90 w-full sm:w-auto"
                }
              >
                {btn.label}
              </Button>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
