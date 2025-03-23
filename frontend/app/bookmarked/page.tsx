"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { Bed, Bath, Ruler, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

interface Bookmark {
  id: any;
  propertyId: number; // We'll use propertyId consistently
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  image_url?: string;
}

export default function BookmarkedPage() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const userId = 1; // Example user

  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/bookmarks/${userId}`);
        // The server might return { id, title, ... } so we rename `id` -> `propertyId`:
        const transformed = (response.data as Bookmark[]).map((item: Bookmark) => {
          return {
            ...item,
            propertyId: item.id,
          };
        });
        setBookmarks(transformed);
      } catch (err) {
        console.error("Failed to fetch bookmarks:", err);
      }
    };

    fetchBookmarks();
  }, [userId]);

  const handleDelete = async (propertyId: number) => {
    try {
      await axios({
        method: "DELETE",
        url: "http://localhost:5000/api/bookmarks",
        data: {
          userId,
          propertyId, // consistent
        },
      });

      // Remove from local state
      setBookmarks((prev) => prev.filter((b) => b.propertyId !== propertyId));
      toast.success("Bookmark removed!");
    } catch (err) {
      console.error("Failed to delete bookmark:", err);
      toast.error("Failed to remove bookmark");
    }
  };

  return (
    <main className="container mx-auto px-4 py-10 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-[#0d263b]">Your Bookmarks</h1>

      {bookmarks.length === 0 ? (
        <p className="text-center text-gray-500">No bookmarked properties yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {bookmarks.map((property) => (
            <div
              key={property.propertyId} // Use propertyId as the key
              className="bg-white rounded-lg shadow-md overflow-hidden transition hover:shadow-lg relative"
            >
              {/* Trash Icon */}
              <button
                onClick={() => handleDelete(property.propertyId)}
                className="absolute top-3 right-3 text-red-500 hover:text-red-700 transition"
                title="Remove from bookmarks"
              >
                <Trash2 size={20} />
              </button>

              {/* Image */}
              <div className="h-48 bg-gray-200 flex justify-center items-center">
                {property.image_url ? (
                  <img
                    src={property.image_url}
                    alt={property.title}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <span className="text-gray-500">No Image</span>
                )}
              </div>

              {/* Details */}
              <div className="p-4">
                <h2 className="text-lg font-semibold text-[#0d263b]">{property.title}</h2>
                <p className="text-gray-500 text-sm">@ {property.location}</p>
                <p className="text-[#dc2626] font-bold text-lg mt-2">
                  ${property.price.toLocaleString()}
                </p>

                <div className="flex items-center text-gray-600 text-sm mt-2 space-x-4">
                  <span>
                    <Bed size={16} className="inline mr-1" /> {property.bedrooms} Beds
                  </span>
                  <span>
                    <Bath size={16} className="inline mr-1" /> {property.bathrooms} Baths
                  </span>
                  <span>
                    <Ruler size={16} className="inline mr-1" /> {property.sqft} Sq Ft
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
