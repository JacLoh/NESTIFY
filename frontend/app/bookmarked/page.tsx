"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, BookmarkCheck } from "lucide-react";

interface Property {
  image_url: string | undefined;
  town: ReactNode;
  price: any;
  type: ReactNode;
  location: ReactNode;
  id: number;
  title: string;
}

export default function BookmarkedPage() {
  const [propertyBookmarks, setPropertyBookmarks] = useState<Property[]>([]);
  const [propertyError, setPropertyError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    const fetchPropertyBookmarks = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/bookmarks/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch property bookmarks");
        const data = await res.json();
        setPropertyBookmarks(data);
        localStorage.setItem("bookmarkedProperties", JSON.stringify(data.map((p: Property) => p.id)));
      } catch (err) {
        setPropertyError("Failed to load property bookmarks");
      }
    };

    fetchPropertyBookmarks();
  }, [router]);

  const handleRemovePropertyBookmark = async (propertyId: number) => {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
      if (!token || !userId) {
        router.push("/login");
        return;
      }

      const res = await fetch("http://localhost:5000/api/bookmarks", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId, propertyId }),
      });

      if (!res.ok) throw new Error("Failed to remove property bookmark");
      const updated = propertyBookmarks.filter((p) => p.id !== propertyId);
      setPropertyBookmarks(updated);

      localStorage.setItem("bookmarkedProperties", JSON.stringify(updated.map((p) => p.id)));
      alert("Property removed from bookmarks.");
    } catch (err) {
      console.error("Error removing property bookmark:", err);
      setPropertyError("Error removing property bookmark. Please try again.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Home className="h-6 w-6" /> My Bookmarked Properties
      </h1>

      {propertyError && <p className="text-red-500 mb-4">{propertyError}</p>}

      {propertyBookmarks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {propertyBookmarks.map((property) => (
            <div key={property.id} className="border rounded-lg overflow-hidden shadow-md bg-white relative">
              <Link href={`/property/${property.id}`}>
                <img src={property.image_url} alt={property.title} className="w-full h-48 object-cover" />
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleRemovePropertyBookmark(property.id);
                }}
                className="absolute top-2 right-2 bg-white/80 hover:bg-white/90 rounded-full"
              >
                <BookmarkCheck className="h-5 w-5 text-blue-600" />
              </Button>
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-1">{property.title}</h2>
                <p className="text-sm text-gray-500 mb-1">
                  {property.location}, {property.town}
                </p>
                <p className="text-sm text-gray-500 mb-1">Type: {property.type}</p>
                <p className="text-lg font-bold text-blue-600 mb-3">
                  ${property.price.toLocaleString()}
                </p>
                <Link href={`/property/${property.id}`} className="text-sm text-blue-600 hover:underline">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="text-xl font-medium text-gray-700 mb-2">No Bookmarked Properties</h3>
          <p className="text-gray-500 mb-6">You haven't bookmarked any properties yet.</p>
          <Link href="/discover">
            <Button className="bg-primary hover:bg-primary/90">Discover Properties</Button>
          </Link>
        </div>
      )}
    </div>
  );
}