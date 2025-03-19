"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import toast from "react-hot-toast";

export default function BookmarkedPropertiesPage() {
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(storedFavorites);
  }, []);

  // Function to remove a specific property
  const removeFavorite = (id: string) => {
    const updatedFavorites = favorites.filter((property) => property.id !== id);
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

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
        <h1 className="text-3xl font-bold mb-6 text-center">Bookmarked Properties</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {favorites.length > 0 ? (
            favorites.map((property) => (
              <div key={property.id} className="bg-white p-4 rounded-lg shadow-md relative">
                {/* Image Placeholder */}
                <div className="w-full h-40 bg-gray-200 flex items-center justify-center rounded-md mb-4">
                  <span className="text-gray-500">No Image</span>
                </div>

                {/* Property Details */}
                <h2 className="text-lg font-semibold">{property.title}</h2>
                <p className="text-gray-500 text-sm">@ {property.location}</p>
                <p className="text-red-600 font-bold text-lg">${property.price.toLocaleString()}</p>

                {/* Property Stats */}
                <div className="flex items-center text-gray-600 text-sm mt-2 space-x-4">
                  <span>🛏 {property.bedrooms} Beds</span>
                  <span>🛁 {property.bathrooms} Baths</span>
                  <span>📏 {property.sqft} Sq Ft</span>
                </div>

                {/* Delete Button */}
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-3 right-3 p-2 bg-red-500 rounded-full shadow-md hover:bg-red-600"
                  onClick={() => removeFavorite(property.id)}
                >
                  <Trash2 size={20} className="text-white" />
                </motion.button>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center col-span-2">No bookmarked properties yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
function setProperties(arg0: never[]) {
  throw new Error("Function not implemented.");
}

