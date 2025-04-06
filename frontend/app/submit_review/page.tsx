// "use client";

// import { useState, useEffect } from "react";
// import { useSearchParams, useRouter } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import toast from "react-hot-toast";

// export default function SubmitReviewPage() {
//   const searchParams = useSearchParams();
//   const router = useRouter();
//   const propertyId = searchParams.get("propertyId");

//   // For demonstration, we simulate fetching property details
//   // In a real app you might fetch property data from your API.
//   const [property, setProperty] = useState<{ id?: string; title: string } | null>(null);

//   useEffect(() => {
//     if (!propertyId) {
//       router.push("/");
//       return;
//     }
    
//     const storedProperties = [
//       { id: "1", title: "Pearl St, 98, 121 Pearl St, Apt 4" },
//       { id: "2", title: "Madison Ave, Apt 4B" },
//       { id: "3", title: "Park Ave, Apt 7C" },
//       { id: "4", title: "5th Ave, Penthouse" },
//     ];

//     const selectedProperty = storedProperties.find((p) => p.id === propertyId);
//     if (selectedProperty) {
//       setProperty(selectedProperty);
//     } else {
//       setProperty({ title: "Unknown Property" });
//     }
//   }, [propertyId, router]);

//   const [rating, setRating] = useState(0);
//   const [reviewText, setReviewText] = useState("");

//   const handleSubmit = () => {
//     if (!reviewText.trim() || rating === 0) {
//       toast.error("Please enter a review and select a rating.");
//       return;
//     }

//     const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
//     const newReview = {
//       propertyId,
//       propertyName: property?.title || "Unknown Property",
//       rating,
//       text: reviewText,
//       date: new Date().toISOString(),
//       id: Date.now(),
//     };

//     const updatedReviews = [...storedReviews, newReview];
//     localStorage.setItem("reviews", JSON.stringify(updatedReviews));

//     toast.success("Review submitted successfully!");
//     // Redirect back to the review page filtered by this property
//     router.push(`/review?propertyId=${propertyId}`);
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-10">
//       <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
//         <h1 className="text-2xl font-bold mb-4">Submit Your Review</h1>
//         <p className="mb-4">
//           Reviewing: <strong>{property?.title || "Unknown Property"}</strong>
//         </p>

//         {/* Star Rating Section */}
//         <div className="flex mb-4">
//           {[1, 2, 3, 4, 5].map((star) => (
//             <button key={star} onClick={() => setRating(star)}>
//               <span className={star <= rating ? "text-yellow-500 text-2xl" : "text-gray-400 text-2xl"}>
//                 ★
//               </span>
//             </button>
//           ))}
//         </div>

//         {/* Comment Section */}
//         <Textarea
//           placeholder="Write your review here..."
//           value={reviewText}
//           onChange={(e) => setReviewText(e.target.value)}
//           className="w-full mb-4"
//         />

//         {/* Submit Button */}
//         <Button onClick={handleSubmit} className="bg-blue-600 text-white w-full">
//           Submit Review
//         </Button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import toast from "react-hot-toast";

interface Property {
  id: number;
  title: string;
  // ...other fields if needed
}

export default function SubmitReviewPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const propertyId = searchParams.get("propertyId");

  const [property, setProperty] = useState<Property | null>(null);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");

  useEffect(() => {
    if (!propertyId) {
      router.push("/");
      return;
    }

    // Fetch the property from your backend
    const fetchProperty = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/properties/${propertyId}`);
        if (!res.ok) {
          throw new Error("Property not found");
        }
        const data = await res.json();
        setProperty(data);
      } catch (error) {
        console.error("Error fetching property:", error);
        // If fetching fails, set a fallback
        setProperty({ id: 0, title: "Unknown Property" });
      }
    };

    fetchProperty();
  }, [propertyId, router]);

  const handleSubmit = () => {
    if (!reviewText.trim() || rating === 0) {
      toast.error("Please enter a review and select a rating.");
      return;
    }

    // Load existing reviews from localStorage
    const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");

    const newReview = {
      propertyId,
      propertyName: property?.title || "Unknown Property",
      rating,
      text: reviewText,
      date: new Date().toISOString(),
      id: Date.now(), // unique ID
    };

    // Save new review to localStorage
    const updatedReviews = [...storedReviews, newReview];
    localStorage.setItem("reviews", JSON.stringify(updatedReviews));

    toast.success("Review submitted successfully!");
    // Redirect to the review page filtered by this property
    router.push(`/review?propertyId=${propertyId}`);
  };

  // Loading or error states
  if (!property) {
    return (
      <div className="min-h-screen bg-gray-100 p-10">
        <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
          <p>Loading property details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">Submit Your Review</h1>
        <p className="mb-4">
          Reviewing: <strong>{property.title}</strong>
        </p>

        {/* Star Rating Section */}
        <div className="flex mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <button key={star} onClick={() => setRating(star)}>
              <span
                className={
                  star <= rating ? "text-yellow-500 text-2xl" : "text-gray-400 text-2xl"
                }
              >
                ★
              </span>
            </button>
          ))}
        </div>

        {/* Comment Section */}
        <Textarea
          placeholder="Write your review here..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          className="w-full mb-4"
        />

        {/* Submit Button */}
        <Button onClick={handleSubmit} className="bg-blue-600 text-white w-full">
          Submit Review
        </Button>
      </div>
    </div>
  );
}


