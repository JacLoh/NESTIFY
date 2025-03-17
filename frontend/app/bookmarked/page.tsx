"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import React from "react";
import toast from "react-hot-toast";

export default function BookmarkedProperties() {
  const router = useRouter();
  
  const [properties, setProperties] = useState<any[]>([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setProperties(storedFavorites);
  }, []);

  const removeAllFavorites = () => {
    if (window.confirm("Are you sure you want to remove all favorite properties?")) {
      setProperties([]); 
      localStorage.removeItem("favorites"); 
      toast.success("All favorite properties have been removed!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Bookmarked Properties</h1>

        {properties.length > 0 ? 
        (
          <div className="space-y-4">
            {properties.map((property) => (
              <div key={property.id} className="bg-white shadow-lg rounded-lg p-6">
                <h2 className="text-xl font-semibold">{property.title}</h2>
                <p className="text-gray-500">{property.location}</p>
                <p className="text-red-600 font-bold text-lg">${property.price.toLocaleString()}</p>
                <a href="#" className="mt-4 inline-block text-blue-600 font-medium hover:underline">
                  View Property →
                </a>
              </div>
            ))}

            {/* Remove All Favorites Button */}
            <button
              onClick={removeAllFavorites}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Remove All Favorites
            </button>
          </div>
        ) 
        :(<p className="text-gray-500 text-lg">No bookmarked properties.</p>)}
      </div>
    </div>
  );
}
