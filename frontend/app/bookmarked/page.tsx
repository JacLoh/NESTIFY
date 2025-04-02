"use client";

import { useEffect, useState } from "react";
import PropertyCard from "@/components/property-card";
import { useRouter } from "next/navigation";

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

export default function BookmarkedPage() {
  const [bookmarks, setBookmarks] = useState<Property[]>([]);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    const fetchBookmarks = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/bookmarks/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch bookmarks");
        const data = await res.json();
        setBookmarks(data);
      } catch (err) {
        setError("Failed to load bookmarks");
      }
    };

    fetchBookmarks();
  }, [router]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Bookmarked Properties</h1>
      {error && <p className="text-red-500">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bookmarks.map((property) => (
          <PropertyCard key={property.id} {...property} />
        ))}
      </div>
    </div>
  );
}
