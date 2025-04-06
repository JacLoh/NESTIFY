// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";

// interface Property {
//   id: number;
//   title: string;
//   location: string;
//   town: string;
//   price: number;
//   description: string;
//   image_url: string;
//   type: string;
//   latitude: number;
//   longitude: number;
// }

// export default function PropertyDetailPage() {
//   const { id } = useParams();
//   const router = useRouter();
//   const [property, setProperty] = useState<Property | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [isFavorited, setIsFavorited] = useState(false);

//   // Fetch the property details
//   useEffect(() => {
//     const fetchProperty = async () => {
//       try {
//         const res = await fetch(`http://localhost:5000/api/properties/${id}`);
//         if (!res.ok) throw new Error("Property not found");
//         const data = await res.json();
//         setProperty(data);
//       } catch (err) {
//         setError("Error fetching property");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProperty();
//   }, [id]);

//   // Check if the property is already bookmarked by this user
//   useEffect(() => {
//     const checkIfFavorited = async () => {
//       const token = localStorage.getItem("token");
//       const userId = localStorage.getItem("userId");
//       if (!token || !userId || !property) return;
//       try {
//         const res = await fetch(`http://localhost:5000/api/bookmarks/${userId}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (res.ok) {
//           const data: Property[] = await res.json();
//           // If the current property's id exists in the bookmarked list, mark it as favorited
//           const fav = data.some((bookmark) => bookmark.id === property.id);
//           setIsFavorited(fav);
//         }
//       } catch (err) {
//         console.error("Error checking favorite status", err);
//       }
//     };
//     checkIfFavorited();
//   }, [property]);

//   // Toggle favorite state and call the appropriate backend endpoint
//   const toggleFavorite = async () => {
//     const token = localStorage.getItem("token");
//     const userId = localStorage.getItem("userId");
//     if (!token || !userId) {
//       router.push("/login");
//       return;
//     }
//     if (!property) return;

//     if (!isFavorited) {
//       // Add bookmark via POST
//       try {
//         const res = await fetch("http://localhost:5000/api/bookmarks", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({
//             userId,
//             propertyId: property.id,
//           }),
//         });
//         if (!res.ok) {
//           throw new Error("Failed to add bookmark");
//         }
//         setIsFavorited(true);
//       } catch (err) {
//         console.error("Error adding bookmark:", err);
//       }
//     } else {
//       // Remove bookmark via DELETE
//       try {
//         const res = await fetch("http://localhost:5000/api/bookmarks", {
//           method: "DELETE",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({
//             userId,
//             propertyId: property.id,
//           }),
//         });
//         if (!res.ok) {
//           throw new Error("Failed to remove bookmark");
//         }
//         setIsFavorited(false);
//       } catch (err) {
//         console.error("Error removing bookmark:", err);
//       }
//     }
//   };

//   if (loading) return <p>Loading...</p>;
//   if (error || !property) return <p className="text-red-500">{error || "Property not found"}</p>;

//   return (
//     <div className="container mx-auto px-4 py-8">
//       {/* Header with property title and heart button */}
//       <div className="flex items-center justify-between">
//         <h1 className="text-3xl font-bold mb-4">{property.title}</h1>
//         <button onClick={toggleFavorite} className="text-3xl focus:outline-none">
//           {/* Heart icon: red if favorited, gray if not */}
//           <span className={isFavorited ? "text-red-500" : "text-gray-500"}>♥</span>
//         </button>
//       </div>

//       {/* Property details */}
//       <img src={property.image_url} alt={property.title} className="w-full h-96 object-cover mb-4" />
//       <p><strong>Location:</strong> {property.location}</p>
//       <p><strong>Town:</strong> {property.town}</p>
//       <p><strong>Type:</strong> {property.type}</p>
//       <p><strong>Price:</strong> ${property.price}</p>
//       <p><strong>Latitude:</strong> {property.latitude}</p>
//       <p><strong>Longitude:</strong> {property.longitude}</p>
//       <p className="mt-4">{property.description}</p>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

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

export default function PropertyDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isFavorited, setIsFavorited] = useState(false);

  // Fetch the property details
  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/properties/${id}`);
        if (!res.ok) throw new Error("Property not found");
        const data = await res.json();
        setProperty(data);
      } catch (err) {
        setError("Error fetching property");
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  // Check if the property is already bookmarked by this user
  useEffect(() => {
    const checkIfFavorited = async () => {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
      if (!token || !userId || !property) return;
      try {
        const res = await fetch(`http://localhost:5000/api/bookmarks/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data: Property[] = await res.json();
          // If the current property's id exists in the bookmarked list, mark it as favorited
          const fav = data.some((bookmark) => bookmark.id === property.id);
          setIsFavorited(fav);
        }
      } catch (err) {
        console.error("Error checking favorite status", err);
      }
    };
    checkIfFavorited();
  }, [property]);

  // Toggle favorite state and call the appropriate backend endpoint
  const toggleFavorite = async () => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    if (!token || !userId) {
      router.push("/login");
      return;
    }
    if (!property) return;

    if (!isFavorited) {
      // Add bookmark via POST
      try {
        const res = await fetch("http://localhost:5000/api/bookmarks", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            userId,
            propertyId: property.id,
          }),
        });
        if (!res.ok) {
          throw new Error("Failed to add bookmark");
        }
        setIsFavorited(true);
      } catch (err) {
        console.error("Error adding bookmark:", err);
      }
    } else {
      // Remove bookmark via DELETE
      try {
        const res = await fetch("http://localhost:5000/api/bookmarks", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            userId,
            propertyId: property.id,
          }),
        });
        if (!res.ok) {
          throw new Error("Failed to remove bookmark");
        }
        setIsFavorited(false);
      } catch (err) {
        console.error("Error removing bookmark:", err);
      }
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error || !property)
    return <p className="text-red-500">{error || "Property not found"}</p>;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header with property title and heart button */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold mb-4">{property.title}</h1>
        <button onClick={toggleFavorite} className="text-3xl focus:outline-none">
          {/* Heart icon: red if favorited, gray if not */}
          <span className={isFavorited ? "text-red-500" : "text-gray-500"}>♥</span>
        </button>
      </div>

      {/* Property details */}
      <img
        src={property.image_url}
        alt={property.title}
        className="w-full h-96 object-cover mb-4"
      />
      <p>
        <strong>Location:</strong> {property.location}
      </p>
      <p>
        <strong>Town:</strong> {property.town}
      </p>
      <p>
        <strong>Type:</strong> {property.type}
      </p>
      <p>
        <strong>Price:</strong> ${property.price}
      </p>
      <p>
        <strong>Latitude:</strong> {property.latitude}
      </p>
      <p>
        <strong>Longitude:</strong> {property.longitude}
      </p>
      <p className="mt-4">{property.description}</p>

      {/* Review buttons at the bottom */}
      <div className="flex justify-center mt-8 space-x-4">
        <button
          onClick={() => router.push(`/submit_review?propertyId=${property.id}`)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Leave a Review
        </button>
        <button
          onClick={() => router.push(`/review?propertyId=${property.id}`)}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          View All Reviews
        </button>
      </div>
    </div>
  );
}