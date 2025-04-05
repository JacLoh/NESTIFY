"use client";
<<<<<<< HEAD
import { useState, useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
import { useRouter, useSearchParams, useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Heart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";

// export default function PropertyDetailPage({ params }: { params: { id: string } }) 
export default function PropertyDetailPage(){
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useParams();
  const propertyId = params?.id || searchParams.get("id");
  const [property, setProperty] = useState<any>(null);
  const [favorites, setFavorites] = useState<any[]>([]);
=======

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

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

export default function PropertyDetailPage() {
  const { id } = useParams();
  const [property, setProperty] = useState<Property | null>(null);
>>>>>>> 5bcf4785a1cfabe2389696d3a1467ffb8bc83915
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/properties/${id}`);
        if (!res.ok) throw new Error("Property not found");
        const data = await res.json();
        setProperty(data);
      } catch (err) {
        setError("Error fetching property");
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error || !property) return <p className="text-red-500">{error || "Property not found"}</p>;

  return (
<<<<<<< HEAD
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

        {/* Property Image with Favorite Button */}
        <div className="relative mb-8 rounded-lg overflow-hidden">
          <Image
            src={property.image || "/placeholder.svg"}
            alt="Property"
            width={800}
            height={400}
            className="w-full object-cover rounded-lg"
          />
          {/* Favorite Button inside the relative container */}
          <div className="absolute top-4 right-4">
            <Button
              onClick={toggleFavorite}
              size="icon"
              variant="secondary"
              className="bg-white/80 hover:bg-white rounded-full h-10 w-10"
            >
              <motion.div whileTap={{ scale: 1.7 }} transition={{ type: "spring", stiffness: 300 }}>
                <Heart size={24} color={isFavorited ? "red" : "gray"} fill={isFavorited ? "red" : "none"} />
              </motion.div>
            </Button>
          </div>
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
=======
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">{property.title}</h1>
      <img src={property.image_url} alt={property.title} className="w-full h-96 object-cover mb-4" />
      <p><strong>Location:</strong> {property.location}</p>
      <p><strong>Town:</strong> {property.town}</p>
      <p><strong>Type:</strong> {property.type}</p>
      <p><strong>Price:</strong> ${property.price}</p>
      <p><strong>Latitude:</strong> {property.latitude}</p>
      <p><strong>Longitude:</strong> {property.longitude}</p>
      <p className="mt-4">{property.description}</p>
>>>>>>> 5bcf4785a1cfabe2389696d3a1467ffb8bc83915
    </div>
  );
}
