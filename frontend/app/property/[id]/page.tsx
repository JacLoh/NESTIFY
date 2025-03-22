"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Heart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";

interface Property {
  id: any;
  propertyId: number;
  title: string;
  location: string;
  price: number;
  // include any other fields you expect (like image_url, type, etc.)
}

export default function PropertyDetailPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const propertyId = params?.id || searchParams.get("id");
  const [property, setProperty] = useState<any>(null);
  const [favorites, setFavorites] = useState<Property[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Consolidate useEffect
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
        const response = await fetch(`http://localhost:5000/api/properties/${propertyId}`);
        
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


    const fetchFavorites = async (userId: number) => {
      try {
        const response = await axios.get(`http://localhost:5000/api/bookmarks/${userId}`);
        setFavorites(response.data as Property[]); // response.data is array of bookmarked properties
      } catch (err) {
        console.error("Failed to load favorites", err);
      }
    };

    const userId = 1; // Replace with actual user ID logic
    fetchProperty();
    fetchFavorites(userId);
  }, [propertyId]); // Only rerun when propertyId changes

  const isFavorited = favorites.some((fav) => fav.id === property?.id); // or propertyId if using that


  const toggleFavorite = async () => {
    const userId = 1;
  
    // Already bookmarked?
    const isBookmarked = favorites.some(fav => fav.id === property.id);
  
    if (isBookmarked) {
      toast.error("Unbookmark not implemented yet"); // Optional: Add remove logic later
      return;
    }
  
    try {
      await axios.post("http://localhost:5000/api/bookmarks", {
        userId: 1,
        propertyId: property.id,
        propertyTitle: property.title, // ✅ must match backend param name
      });
  
      // Re-fetch the updated favorites
      const updated = await axios.get(`http://localhost:5000/api/bookmarks/${userId}`);
      setFavorites(updated.data as Property[]);
  
      toast.success("Property bookmarked!");
    } catch (error) {
      toast.error("Failed to bookmark property");
      console.error(error);
    }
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
          {/* Favorite= Button */}
          <div className="absolute top-4 right-4 flex space-x-2">
            <Button onClick={toggleFavorite} size="icon" variant="secondary" className="bg-white/80 hover:bg-white rounded-full h-10 w-10">
              <motion.div whileTap={{ scale: 1.2 }} transition={{ type: "spring", stiffness: 300 }}>
                <Heart size={20} color={isFavorited ? "red" : "gray"} fill={isFavorited ? "red" : "none"}/>
              </motion.div>
            </Button>
          </div>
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
            <h2 className="text-xl font-semibold mb-4 text-[#0d263b]">Amenities</h2>
            <p className="text-[#7c8893]">View all available amenities.</p>
          </TabsContent>
          <TabsContent value="map" className="bg-white p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-[#0d263b]">Map</h2>
            <p className="text-[#7c8893]">View location on map.</p>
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
