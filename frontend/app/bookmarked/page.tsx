"use client";

import { useEffect, useState } from "react";
import PropertyCard from "@/components/property-card";
import { useRouter } from "next/navigation";

interface Property {
  id: number;
  title: string;
  // ...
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
          headers: {
            Authorization: `Bearer ${token}`,
          },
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

  // Remove bookmark
  const handleRemoveBookmark = async (propertyId: number) => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    if (!token || !userId) {
      router.push("/login");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/bookmarks", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId, propertyId }),
      });

      if (!res.ok) {
        throw new Error("Failed to remove bookmark");
      }

      // Remove the property from local state
      setBookmarks((prev) => prev.filter((item) => item.id !== propertyId));
    } catch (error) {
      console.error("Error removing bookmark:", error);
      setError("Could not remove bookmark. Please try again.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Bookmarked Properties</h1>
      {error && <p className="text-red-500">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bookmarks.map((property) => (
          <div key={property.id} className="relative border rounded p-4">
            <PropertyCard location={""} town={""} price={0} image_url={""} type={""} {...property} />
            {/* Cute dustbin (trash) icon button */}
            <button
              onClick={() => handleRemoveBookmark(property.id)}
              className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600"
            >
              {/* Example trash icon (SVG) */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 16 16"
                className="w-4 h-4"
              >
                <path d="M2.5 4.5A.5.5 0 0 1 3 4h10a.5.5 0 0 1 .5.5V5H2v-.5zM3 5h10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5zm3 3.5a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0v-3zm3 0a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0v-3z" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}