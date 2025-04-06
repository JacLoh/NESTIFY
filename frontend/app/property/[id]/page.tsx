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
<<<<<<< HEAD
=======
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Bookmark, BookmarkCheck, Star } from "lucide-react";
>>>>>>> 007b537678bef5105c36711e9cd751675d734d07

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

interface Amenity {
  name: string;
  distance: string;
}

interface Review {
  content: string;
  author: string;
}

interface SimilarProperty {
  id: number;
  title: string;
  town: string;
  image_url: string;
}

export default function PropertyDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [property, setProperty] = useState<Property | null>(null);
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [similarProperties, setSimilarProperties] = useState<SimilarProperty[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
<<<<<<< HEAD
  const [isFavorited, setIsFavorited] = useState(false);
=======
  const [isBookmarked, setIsBookmarked] = useState(false);
  const router = useRouter();
>>>>>>> 007b537678bef5105c36711e9cd751675d734d07

  // Fetch the property details
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    
    if (!token || !userId) {
      router.push("/login");
      return;
    }
    
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");
        
        const [propertyRes, amenitiesRes, reviewsRes, similarRes, bookmarkRes] = await Promise.all([
          fetch(`http://localhost:5000/api/properties/${id}`),
          fetch(`http://localhost:5000/api/amenities/${id}`),
          fetch(`http://localhost:5000/api/reviews/${id}`),
          fetch(`http://localhost:5000/api/properties/${id}/similar`),
          fetch(`http://localhost:5000/api/bookmarks/check/${userId}/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
        ]);

        if (!propertyRes.ok) throw new Error("Failed to fetch property.");
        const propertyData = await propertyRes.json();
        const amenitiesData = amenitiesRes.ok ? await amenitiesRes.json() : [];
        const reviewsData = reviewsRes.ok ? await reviewsRes.json() : [];
        const similarData = similarRes.ok ? await similarRes.json() : [];
        
        // Check if property is bookmarked
        if (bookmarkRes.ok) {
          const bookmarkData = await bookmarkRes.json();
          setIsBookmarked(bookmarkData.isBookmarked);
        } else {
          // If the API fails, check localStorage as fallback
          const bookmarkedProperties = JSON.parse(localStorage.getItem("bookmarkedProperties") || "[]");
          setIsBookmarked(bookmarkedProperties.includes(Number(id)));
        }

        setProperty(propertyData);
        setAmenities(amenitiesData);
        setReviews(reviewsData);
        setSimilarProperties(similarData);
      } catch (err) {
        setError("Error loading property data.");
      } finally {
        setLoading(false);
      }
    };

<<<<<<< HEAD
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
=======
    fetchData();
  }, [id, router]);

  const handleBookmark = async () => {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
      
      if (!token || !userId) {
        router.push("/login");
        return;
      }
      
      if (isBookmarked) {
        // Since the backend doesn't have a DELETE endpoint for bookmarks,
        // we'll just update the UI and localStorage
        setIsBookmarked(false);
        
        // Update localStorage
        const bookmarkedProperties = JSON.parse(localStorage.getItem("bookmarkedProperties") || "[]");
        const updatedBookmarks = bookmarkedProperties.filter((propId: number) => propId !== Number(id));
        localStorage.setItem("bookmarkedProperties", JSON.stringify(updatedBookmarks));
        
        // Notify the user
        alert("Property removed from bookmarks. Note: Due to backend limitations, the bookmark will reappear after page refresh. This will be fixed in a future update.");
      } else {
        // Add bookmark
        const response = await fetch("http://localhost:5000/api/bookmarks", {
>>>>>>> 007b537678bef5105c36711e9cd751675d734d07
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            userId,
<<<<<<< HEAD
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
=======
            propertyId: id,
          }),
        });
        
        if (response.ok) {
          setIsBookmarked(true);
          
          // Also update localStorage
          const bookmarkedProperties = JSON.parse(localStorage.getItem("bookmarkedProperties") || "[]");
          if (!bookmarkedProperties.includes(Number(id))) {
            bookmarkedProperties.push(Number(id));
            localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarkedProperties));
          }
        }
      }
    } catch (error) {
      console.error("Error toggling bookmark:", error);
      
      // Fallback to localStorage if API fails
      const bookmarkedProperties = JSON.parse(localStorage.getItem("bookmarkedProperties") || "[]");
      
      if (isBookmarked) {
        // Remove from localStorage
        const updatedBookmarks = bookmarkedProperties.filter((propId: number) => propId !== Number(id));
        localStorage.setItem("bookmarkedProperties", JSON.stringify(updatedBookmarks));
        setIsBookmarked(false);
      } else {
        // Add to localStorage
        if (!bookmarkedProperties.includes(Number(id))) {
          bookmarkedProperties.push(Number(id));
          localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarkedProperties));
        }
        setIsBookmarked(true);
>>>>>>> 007b537678bef5105c36711e9cd751675d734d07
      }
    }
  };

<<<<<<< HEAD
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
=======
  if (loading) return <p className="text-center py-10 text-lg">Loading...</p>;
  if (error || !property)
    return <p className="text-red-500 text-center py-10">{error || "Property not found"}</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Title and Actions */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold text-gray-800">{property.title}</h1>
        <div className="flex space-x-3">
          <button 
            onClick={handleBookmark}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label={isBookmarked ? "Remove from bookmarks" : "Add to bookmarks"}
          >
            {isBookmarked ? (
              <BookmarkCheck className="h-6 w-6 text-primary" />
            ) : (
              <Bookmark className="h-6 w-6 text-gray-500" />
            )}
          </button>
          <Link href={`/interested/${id}`}>
            <Button className="bg-primary hover:bg-primary/90">
              I'm Interested
            </Button>
          </Link>
        </div>
      </div>

      {/* Image */}
      <div className="w-full mb-6 rounded-xl overflow-hidden shadow-lg">
        <img
          src={property.image_url}
          alt={property.title}
          className="w-full h-96 object-cover"
        />
      </div>

      {/* Basic Details */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <div className="space-y-2">
          <p><strong>📍 Location:</strong> {property.location}</p>
          <p><strong>🏙️ Town:</strong> {property.town}</p>
          <p><strong>🏠 Type:</strong> {property.type}</p>
        </div>
        <div className="space-y-2">
          <p><strong>💲 Price:</strong> ${property.price.toLocaleString()}</p>
          <p><strong>🧭 Latitude:</strong> {property.latitude}</p>
          <p><strong>🧭 Longitude:</strong> {property.longitude}</p>
        </div>
      </div>

      {/* Description */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-2 text-gray-700">Description</h2>
        <p className="text-gray-600 leading-relaxed">{property.description}</p>
      </div>

      {/* Amenities Nearby */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">🛍️ Amenities Nearby</h2>
        {amenities.length > 0 ? (
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-600 list-disc pl-5">
            {amenities.map((amenity, idx) => (
              <li key={idx}>{amenity.name} ({amenity.distance})</li>
            ))}
          </ul>
        ) : (
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center mb-2">
                  <img src="/school.png" alt="School" className="w-6 h-6 mr-2" />
                  <h3 className="font-semibold">Schools</h3>
                </div>
                <p className="text-gray-600 text-sm">Data for nearby schools will be available soon.</p>
              </div>
              
              <div className="flex-1 p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center mb-2">
                  <img src="/food.png" alt="Food" className="w-6 h-6 mr-2" />
                  <h3 className="font-semibold">Dining</h3>
                </div>
                <p className="text-gray-600 text-sm">Data for nearby restaurants will be available soon.</p>
              </div>
              
              <div className="flex-1 p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center mb-2">
                  <img src="/bus.png" alt="Transport" className="w-6 h-6 mr-2" />
                  <h3 className="font-semibold">Transport</h3>
                </div>
                <p className="text-gray-600 text-sm">Data for nearby transport will be available soon.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Resident Reviews */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-700">📝 Resident Reviews</h2>
          <Link href={`/submit_review?propertyId=${id}`}>
            <Button variant="outline" className="flex items-center">
              <Star className="h-4 w-4 mr-1" />
              Write a Review
            </Button>
          </Link>
        </div>
        
        {reviews.length > 0 ? (
          <div className="space-y-4">
            {reviews.map((review, idx) => (
              <div
                key={idx}
                className="p-4 bg-gray-100 rounded-xl shadow"
              >
                <div className="flex items-center mb-2">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <span key={index} className="text-yellow-400">
                        {index < 4 ? "★" : "☆"}
                      </span>
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-500">4.0/5.0</span>
                </div>
                <p className="text-gray-700 italic">"{review.content}"</p>
                <p className="text-sm text-gray-500 mt-1">– {review.author}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <p className="text-gray-600">No reviews yet for this property. Be the first to share your experience!</p>
          </div>
        )}
      </div>

      {/* Similar Properties */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">🏡 Similar Properties</h2>
        {similarProperties.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {similarProperties.map((simProp) => (
              <Link href={`/property/${simProp.id}`} key={simProp.id}>
                <div
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <img
                    src={simProp.image_url}
                    alt={simProp.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-800">{simProp.title}</h3>
                    <p className="text-sm text-gray-600">{simProp.town}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <p className="text-gray-600">Similar properties based on this location will be displayed here.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <div className="w-full h-40 bg-gray-200 animate-pulse"></div>
                  <div className="p-4">
                    <div className="h-5 bg-gray-200 rounded w-3/4 mb-2 animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
>>>>>>> 007b537678bef5105c36711e9cd751675d734d07
    </div>
  );
}