"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BookmarkedPropertiesPage() {
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(storedFavorites);
  }, []);

  const removeAllFavorites = () => {
    setFavorites([]);
    localStorage.removeItem("favorites");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Bookmarked Properties</h1>

        {/* Grid Layout for Property Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {favorites.length > 0 ? (
            favorites.map((property: any) => (
              <div
                key={property.id}
                className="bg-white p-5 rounded-lg shadow-md w-full max-w-[350px] mx-auto border"
              >
                {/* Placeholder for Image */}
                <div className="bg-gray-200 h-48 w-full rounded-md mb-4 flex items-center justify-center">
                  <span className="text-gray-500">No Image</span>
                </div>

                {/* Property Title */}
                <h2 className="text-lg font-bold">{property.title}</h2>

                {/* Property Location */}
                <p className="text-gray-500 text-sm">@ New York, NY</p>

                {/* Property Price */}
                <p className="text-red-500 font-bold text-lg mt-1">
                  ${property.price.toLocaleString()}
                </p>

                {/* Property Details */}
                <div className="text-gray-500 text-sm mt-2 flex space-x-4">
                  <span>🛏 {property.bedrooms} Beds</span>
                  <span>🛁 {property.bathrooms} Baths</span>
                  <span>📏 {property.sqft} Sq Ft</span>
                </div>

                {/* View Property Button */}
                <Link
                  href={`/property/${property.id}`}
                  className="block mt-4 text-blue-500 font-semibold"
                >
                  View →
                </Link>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center col-span-full">No bookmarked properties yet.</p>
          )}
        </div>

        {/* Restore Original Remove Button Styling */}
        {favorites.length > 0 && (
          <div className="flex justify-center mt-6">
            <Button
              onClick={removeAllFavorites}
              className="bg-red-600 text-white px-6 py-3 text-lg rounded-md hover:bg-red-700 transition"
            >
              Remove All Favorites
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

