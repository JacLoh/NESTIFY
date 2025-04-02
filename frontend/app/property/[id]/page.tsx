"use client";
<<<<<<< HEAD
import { useState, useEffect, ReactNode } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
=======
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
import Image from "next/image";
import Link from "next/link";
import { MapPin, Heart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";

<<<<<<< HEAD
interface Property {
  town: ReactNode;
  type: ReactNode;
  description: ReactNode;
  image: string;
  propertyId: number; // We'll store the property’s primary key here
  title: string;
  location: string;
  price: number;
  // ...any other fields you need
}

export default function PropertyDetailPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const propertyIdFromURL = params?.id || searchParams.get("id");

  const [property, setProperty] = useState<Property | null>(null);
  const [favorites, setFavorites] = useState<Property[]>([]);

=======
export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const propertyId = params?.id || searchParams.get("id");
  const [property, setProperty] = useState<any>(null);
  const [favorites, setFavorites] = useState<any[]>([]);
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Consolidate useEffect
  useEffect(() => {
    const fetchProperty = async () => {
<<<<<<< HEAD
      if (!propertyIdFromURL) {
        console.error("Property ID is undefined in URL.");
        setLoading(false);
        setError("Invalid property ID.");
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`http://localhost:5000/api/properties/${propertyIdFromURL}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Fetched property details:", data);

        if (!data) {
          throw new Error("Invalid response format");
        }

        // TRANSFORM: rename `data.id` to `propertyId`
        const transformed = {
          ...data,
          propertyId: data.id,
        };
        delete transformed.id; // remove the old `id`

        setProperty(transformed);
      } catch (err) {
        console.error("Error fetching property details:", err);
        setError("Failed to load property details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    const fetchFavorites = async (userId: number) => {
      try {
        const response = await axios.get(`http://localhost:5000/api/bookmarks/${userId}`);
        // The server probably returns an array of property objects with `.id`.
        // We'll rename each `.id` to `.propertyId` for consistency:
        const transformed = (response.data as Property[]).map((item: any) => {
          return {
            ...item,
            propertyId: item.id,
          };
        });
        setFavorites(transformed);
      } catch (err) {
        console.error("Failed to load favorites", err);
      }
    };

    const userId = 1; // Example user
    fetchProperty();
    fetchFavorites(userId);
  }, [propertyIdFromURL]);

  // Check if this property is already in favorites
  const isFavorited = favorites.some((fav) => fav.propertyId === property?.propertyId);

  const toggleFavorite = async () => {
    if (!property) return;

    const userId = 1; // Example user
    const isBookmarked = favorites.some((fav) => fav.propertyId === property.propertyId);

    try {
      if (isBookmarked) {
        // DELETE
        await axios({
          method: "DELETE",
          url: "http://localhost:5000/api/bookmarks",
          data: {
            userId,
            propertyId: property.propertyId,
          },
        });

        // Remove from local favorites state
        setFavorites((prev) => prev.filter((fav) => fav.propertyId !== property.propertyId));
        toast.success("Removed from bookmarks");
      } else {
        // POST (add bookmark)
        await axios.post("http://localhost:5000/api/bookmarks", {
          userId,
          propertyId: property.propertyId,
          propertyTitle: property.title,
        });

        // Add to local favorites state
        setFavorites((prev) => [...prev, property]);
        toast.success("Property bookmarked!");
      }
    } catch (error) {
      console.error("Failed to toggle bookmark", error);
      toast.error("Bookmark action failed");
    }
  };

  const handleReviewRedirect = () => {
    if (!property) return;
    console.log("Navigating to:", `/submit_review?propertyId=${property.propertyId}`);
    router.push(`/submit_review?propertyId=${property.propertyId}`);
=======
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
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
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
<<<<<<< HEAD
          <Image
            src={property.image || "/placeholder.svg"}
            alt="Property"
            width={800}
            height={400}
            className="w-full object-cover rounded-lg"
          />
          {/* Favorite Button */}
          <div className="absolute top-4 right-4 flex space-x-2">
            <Button
              onClick={toggleFavorite}
              size="icon"
              variant="secondary"
              className="bg-white/80 hover:bg-white rounded-full h-10 w-10"
            >
              <motion.div whileTap={{ scale: 1.2 }} transition={{ type: "spring", stiffness: 300 }}>
                <Heart
                  size={20}
                  color={isFavorited ? "red" : "gray"}
                  fill={isFavorited ? "red" : "none"}
                />
              </motion.div>
            </Button>
          </div>
=======
          <Image src={property.image || "/placeholder.svg"} alt="Property" width={800} height={400} className="w-full object-cover rounded-lg" />
        </div>

        {/* Favorite Button */}
        <div className="absolute top-4 right-4 flex space-x-2">
          <Button onClick={toggleFavorite} size="icon" variant="secondary" className="bg-white/80 hover:bg-white rounded-full h-10 w-10">
            <motion.div whileTap={{ scale: 1.7 }} transition={{ type: "spring", stiffness: 300 }}>
              <Heart size={120} color={isFavorited ? "red" : "gray"} fill={isFavorited ? "red" : "none"} />
            </motion.div>
          </Button>
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
        </div>

        {/* Example Property Stats */}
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
            {/* ... more details */}
            <div className="flex gap-4">
<<<<<<< HEAD
              <Link href={`/interested/${property.propertyId}`}>
=======
              <Link href={`/interested/${property.id}`}>
>>>>>>> 862e731dc2636af5751357b093e6e1518514a70f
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
