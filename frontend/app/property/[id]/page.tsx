"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image"
import Link from "next/link"
import { MapPin, Heart, Share2, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import PropertyCard from "@/components/property-card"
import React from "react";
import { motion } from "framer-motion";


export default function PropertyDetailPage({ params }: { params: { id: string } }) {

  const router = useRouter();

  const property = {
    id: params.id,
    title: "Pearl St, 98, 121 Pearl St, Apt 4",
    location: "New York, NY",
    price: 2800000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1400,
    description:
      "Beautiful apartment in the heart of New York. This spacious 3-bedroom, 2-bathroom apartment features hardwood floors, stainless steel appliances, and large windows with plenty of natural light.",
  }


  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(storedFavorites);
  }, []);

  const isFavorited = favorites.some((fav) => fav.id === property.id);

  const toggleFavorite = () => {
    setFavorites((prevFavorites) => {
      let updatedFavorites;
      if (isFavorited) {
        updatedFavorites = prevFavorites.filter((fav) => fav.id !== property.id);
      } else {
        updatedFavorites = [...prevFavorites, property];
      }
      
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites)); // ✅ Update localStorage
      return updatedFavorites;
    });
  };

  const removeAllFavorites = () => {
    setFavorites([]); 
    localStorage.removeItem("favorites"); 
  };

  const handlereaction = (reaction: string) => {
    router.push(`/submit_review?reaction=${reaction}&propertyId=${property.id}`);
  };

  const similarProperties = [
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
  ]

  return (
    <div className="min-h-screen bg-[#f4f9ff]">
      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Back Button */}
        <Link href="/discover" className="inline-flex items-center text-[#0061e0] mb-6">
          <ArrowLeft size={16} className="mr-1" />
          Back to listings
        </Link>

        {/* Property Header */}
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

        {/* Property Image */}
        <div className="relative mb-8 rounded-lg overflow-hidden">
          <Image
            src="/placeholder.svg?height=400&width=800"
            alt="Property"
            width={800}
            height={400}
            className="w-full object-cover rounded-lg"
          />

          {/* Favorite and Share Button */}
          <div className="absolute top-4 right-4 flex space-x-2">
          <Button onClick={toggleFavorite} size="icon" variant="secondary" className="bg-white/80 hover:bg-white rounded-full h-10 w-10">
            <motion.div whileTap={{ scale: 1.2 }} transition={{ type: "spring", stiffness: 300 }}>
              <Heart size={20} color={isFavorited ? "red" : "gray"} fill={isFavorited ? "red" : "none"}/>
            </motion.div>
          </Button>
            <Button size="icon" variant="secondary" className="bg-white/80 hover:bg-white rounded-full h-10 w-10">
              <Share2 size={20} />
            </Button>
          </div>

          <div className="absolute top-4 right-4 flex space-x-2">
            
          </div>

        </div>

        {/* Property Stats */}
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
              <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90" >Bookmarked Properties</Button>
            </Link>
            </div>

          </TabsContent>
          <TabsContent value="amenities" className="bg-white p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-[#0d263b]">Amenities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex">
                <div className="mr-3 h-16 w-16 overflow-hidden rounded-lg">
                  <Image
                    src="/placeholder.svg?height=64&width=64"
                    alt="Pool"
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-medium text-[#0d263b]">Pool</h3>
                  <p className="text-sm text-[#7c8893]">Swimming Complex</p>
                </div>
              </div>
              <div className="flex">
                <div className="mr-3 h-16 w-16 overflow-hidden rounded-lg">
                  <Image
                    src="/placeholder.svg?height=64&width=64"
                    alt="Gym"
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-medium text-[#0d263b]">Gym</h3>
                  <p className="text-sm text-[#7c8893]">Fitness Complex</p>
                </div>
              </div>
              <div className="flex">
                <div className="mr-3 h-16 w-16 overflow-hidden rounded-lg">
                  <Image
                    src="/placeholder.svg?height=64&width=64"
                    alt="Parking"
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-medium text-[#0d263b]">Parking</h3>
                  <p className="text-sm text-[#7c8893]">Secure Garage</p>
                </div>
              </div>
              <div className="flex">
                <div className="mr-3 h-16 w-16 overflow-hidden rounded-lg">
                  <Image
                    src="/placeholder.svg?height=64&width=64"
                    alt="Lounge"
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-medium text-[#0d263b]">Lounge</h3>
                  <p className="text-sm text-[#7c8893]">Resident Lounge</p>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="map" className="bg-white p-6 rounded-lg h-[300px] flex items-center justify-center">
            <div className="w-full h-full bg-[#ebf5ff] rounded-lg flex items-center justify-center">
              <MapPin size={32} className="text-[#0061e0]" />
            </div>
          </TabsContent>
        </Tabs>

        {/* Similar Properties */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-[#0d263b]">Similar Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {similarProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        </section>

        {/* Voice of Residents */}
        <section className="bg-[#ebf5ff] p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4 text-center text-[#0d263b]">Voice of Residents</h2>
          <div className="flex justify-center space-x-8 mt-6">

            <button onClick={() => handlereaction("like")} className="flex flex-col items-center">
              <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center mb-2">
                <span className="text-[#0061e0]">👍</span>
              </div>
              <span className="text-sm text-[#7c8893]">Like</span>
            </button>

            <button onClick={() => handlereaction("neutral")} className="flex flex-col items-center">
              <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center mb-2">
                <span className="text-[#0061e0]">😐</span>
              </div>
              <span className="text-sm text-[#7c8893]">Neutral</span>
            </button>

            <button onClick={() => handlereaction("dislike")} className="flex flex-col items-center">
              <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center mb-2">
                <span className="text-[#0061e0]">👎</span>
              </div>
              <span className="text-sm text-[#7c8893]">Dislike</span>
            </button>

            {/* <div className="flex flex-col items-center">
              <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center mb-2">
                <span className="text-[#0061e0]">👍</span>
              </div>
              <span className="text-sm text-[#7c8893]">Like</span>
            </div> */}

            {/* <div className="flex flex-col items-center">
              <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center mb-2">
                <span className="text-[#0061e0]">😐</span>
              </div>
              <span className="text-sm text-[#7c8893]">Neutral</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center mb-2">
                <span className="text-[#0061e0]">👎</span>
              </div>
              <span className="text-sm text-[#7c8893]">Dislike</span>
            </div> */}

          </div>
        </section>

      </main>
    </div>
  )
}

