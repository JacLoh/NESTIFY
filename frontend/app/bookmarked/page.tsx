"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import React from "react";

export default function BookmarkedPage() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(storedFavorites);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Bookmarked Properties</h1>
      {favorites.length === 0 ? (
        <p>No bookmarked properties yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favorites.map((property) => (
            <div key={property.id} className="border p-4 rounded-lg shadow">
              <h2 className="text-xl font-semibold">{property.title}</h2>
              <p className="text-sm text-gray-500">{property.location}</p>
              <p className="font-bold text-red-500 mt-2">
                ${property.price?.toLocaleString()}
              </p>
              <button
                onClick={() => router.push(`/property/${property.id}`)}
                className="text-blue-500 mt-4 underline"
              >
                View Property
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

