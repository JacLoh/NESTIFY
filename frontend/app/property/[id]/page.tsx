"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Heart, Share2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { motion } from "framer-motion";
import axios from "axios";

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [property, setProperty] = useState<any>(null);
  const [favorites, setFavorites] = useState<any[]>([]); // This can be for the user's favorites
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null); // Store userId if needed

  // Fetch property data dynamically
  useEffect(() => {
    axios.get(`/api/properties/${params.id}`)
      .then(response => {
        setProperty(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching property details:", error);
        setLoading(false);
      });

    // Optionally, you can also get the userId from somewhere (e.g., session storage, localStorage, or a logged-in user's session)
    const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(storedFavorites);

    // If you want to fetch the user's bookmarked properties, you can call the API here.
    if (userId) {
      axios.get(`/api/bookmarks/${userId}`)
        .then((response: { data: React.SetStateAction<any[]>; }) => {
          setFavorites(response.data); // Update the favorites state with the bookmarked properties
        })
        .catch((error: any) => {
          console.error("Error fetching bookmarked properties:", error);
        });
    }
  }, [params.id, userId]); // You can add userId to the dependency array if you're dynamically fetching bookmarks

  if (loading) {
    return <div className="text-center py-10">Loading property details...</div>;
  }

  if (!property) {
    return <div className="text-center py-10">Property not found.</div>;
  }

  const isFavorited = favorites.some((fav) => fav.id === property.id);

  const toggleFavorite = () => {
    setFavorites((prevFavorites) => {
      let updatedFavorites;
      if (isFavorited) {
        updatedFavorites = prevFavorites.filter((fav) => fav.id !== property.id);
      } else {
        updatedFavorites = [...prevFavorites, property];
      }
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      return updatedFavorites;
    });

    // Optionally update the server if needed, for instance via the bookmarks API
    if (userId) {
      axios.post(`/api/bookmarks/${userId}`, { propertyId: property.id, action: isFavorited ? "remove" : "add" })
        .then((response: any) => {
          console.log("Bookmark status updated", response);
        })
        .catch((error: any) => {
          console.error("Error updating bookmark status", error);
        });
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f9ff]">
      <main className="container mx-auto px-4 py-6">
        <Link href="/discover" className="inline-flex items-center text-[#0061e0] mb-6">
          <ArrowLeft size={16} className="mr-1" /> Back to listings
        </Link>

        <div className="mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#0d263b]">{property.title}</h1>
              <div className="flex items-center mt-1 text-[#7c8893]">
                <MapPin size={16} className="mr-1" />
                <span className="text-sm">{property.location}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[#f6363a] text-2xl font-bold">${property.price.toLocaleString()}</div>
            </div>
          </div>
        </div>

        <div className="relative mb-8 rounded-lg overflow-hidden">
          <Image src={property.image || "/placeholder.svg"} alt="Property" width={800} height={400} className="w-full object-cover rounded-lg" />
          <div className="absolute top-4 right-4 flex space-x-2">
            <Button onClick={toggleFavorite} size="icon" variant="secondary" className="bg-white/80 hover:bg-white rounded-full h-10 w-10">
              <motion.div whileTap={{ scale: 1.2 }} transition={{ type: "spring", stiffness: 300 }}>
                <Heart size={20} color={isFavorited ? "red" : "gray"} fill={isFavorited ? "red" : "none"} />
              </motion.div>
            </Button>
            <Button size="icon" variant="secondary" className="bg-white/80 hover:bg-white rounded-full h-10 w-10">
              <Share2 size={20} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-xl font-bold text-[#0d263b]">{property.bedrooms}</div>
            <div className="text-sm text-[#7c8893]">Bedrooms</div>
          </div>
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-xl font-bold text-[#0d263b]">{property.bathrooms}</div>
            <div className="text-sm text-[#7c8893]">Bathrooms</div>
          </div>
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-xl font-bold text-[#0d263b]">{property.sqft}</div>
            <div className="text-sm text-[#7c8893]">Sq Ft</div>
          </div>
        </div>

        <Tabs defaultValue="details" className="mb-8">
          <TabsList className="w-full bg-white mb-4">
            <TabsTrigger value="details" className="flex-1">Details</TabsTrigger>
            <TabsTrigger value="amenities" className="flex-1">Amenities</TabsTrigger>
            <TabsTrigger value="map" className="flex-1">Map</TabsTrigger>
          </TabsList>
          <TabsContent value="details" className="bg-white p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-[#0d263b]">Property Details</h2>
            <p className="text-[#7c8893] mb-4">{property.description}</p>
            <div className="flex gap-4">
              <Link href={`/interested/${property.id}`}>
                <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90">I'm Interested</Button>
              </Link>
              <Link href="/bookmarked">
                <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90">Bookmarked Properties</Button>
              </Link>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
