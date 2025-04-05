"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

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
        
        // Also update localStorage as fallback
        const bookmarkedIds = data.map((prop: Property) => prop.id);
        localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarkedIds));
      } catch (err) {
        setError("Failed to load bookmarks");
        
        // Try to load from localStorage as fallback
        const bookmarkedIds = JSON.parse(localStorage.getItem("bookmarkedProperties") || "[]");
        if (bookmarkedIds.length > 0) {
          // Fetch properties by IDs
          try {
            const promises = bookmarkedIds.map((id: number) => 
              fetch(`http://localhost:5000/api/properties/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
              }).then(res => res.json())
            );
            
            const properties = await Promise.all(promises);
            setBookmarks(properties);
          } catch (fetchErr) {
            console.error("Error fetching bookmarked properties:", fetchErr);
          }
        }
      }
    };

    fetchBookmarks();
  }, [router]);
  
  const handleRemoveBookmark = async (propertyId: number) => {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
      
      if (!token || !userId) {
        router.push("/login");
        return;
      }
      
      // Remove bookmark via API
      const response = await fetch(`http://localhost:5000/api/bookmarks/${userId}/${propertyId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        // Update local state
        const updatedBookmarks = bookmarks.filter(bookmark => bookmark.id !== propertyId);
        setBookmarks(updatedBookmarks);
        
        // Also update localStorage
        const bookmarkedIds = updatedBookmarks.map(prop => prop.id);
        localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarkedIds));
      }
    } catch (err) {
      console.error("Error removing bookmark:", err);
      
      // Fallback to localStorage if API fails
      const updatedBookmarks = bookmarks.filter(bookmark => bookmark.id !== propertyId);
      setBookmarks(updatedBookmarks);
      
      const bookmarkedIds = updatedBookmarks.map(prop => prop.id);
      localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarkedIds));
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Bookmarked Properties</h1>
      {error && <p className="text-red-500">{error}</p>}
      
      {bookmarks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarks.map((property) => (
            <div key={property.id} className="border rounded-lg overflow-hidden shadow-md bg-white relative group">
              <div className="relative">
                <Link href={`/property/${property.id}`}>
                  <img src={property.image_url} alt={property.title} className="w-full h-48 object-cover" />
                </Link>
                <Button 
                  variant="destructive" 
                  size="sm" 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleRemoveBookmark(property.id);
                  }}
                  className="absolute top-2 right-2 bg-red-500 hover:bg-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-1">{property.title}</h2>
                <p className="text-sm text-gray-500 mb-1">{property.location}, {property.town}</p>
                <p className="text-sm text-gray-500 mb-1">Type: {property.type}</p>
                <p className="text-lg font-bold text-blue-600 mb-3">${property.price.toLocaleString()}</p>
                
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
            <Button className="bg-primary hover:bg-primary/90">
              Discover Properties
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
