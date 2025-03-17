"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import toast from "react-hot-toast";

const properties = [
  { id: "1", title: "Pearl St, 98, 121 Pearl St, Apt 4" },
  { id: "2", title: "Madison Ave, Apt 4B" },
  { id: "3", title: "Park Ave, Apt 7C" },
  { id: "4", title: "5th Ave, Penthouse" }
];

export default function SubmitReviewPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const reaction = searchParams.get("reaction");
  const propertyId = searchParams.get("propertyId");
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const property = properties.find((p) => p.id === propertyId);

  useEffect(() => {
    if (!propertyId) {
      router.push("/"); // Redirect if no property ID
    }
  }, [propertyId, router]);

  const handleSubmit = () => {
    if (!reviewText.trim() || rating === 0) {
      toast.error("Please enter a review and select a rating before submitting.");
      return;
    }
  
    const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
    
    const newReview = { 
      propertyId, 
      propertyName: property?.title || "Unknown Property",  // Fix: Handle missing property names
      reaction, 
      rating, 
      text: reviewText, 
      id: Date.now() 
    };
  
    const updatedReviews = [...storedReviews, newReview];
  
    localStorage.setItem("reviews", JSON.stringify(updatedReviews));
  
    setReviewText("");
    setRating(0);
    toast.success("Review submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">Submit Your Review</h1>
        {property && <p className="text-lg font-semibold mb-2">Property: {property.title}</p>}
        {reaction && (
          <p className="text-lg mb-4">
            You are submitting a {reaction === "like" ? "positive" : reaction === "neutral" ? "neutral" : "negative"} review.
          </p>
        )}

        {/* Show feedback submitted message */}
        {submitted ? (
          <p className="text-green-600 text-lg">Feedback submitted! Redirecting...</p>
        ) : (
          <>
            {/* Star Rating System */}
            <div className="flex mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} onClick={() => setRating(star)}>
                  <span className={star <= rating ? "text-yellow-500 text-2xl" : "text-gray-400 text-2xl"}>★</span>
                </button>
              ))}
            </div>

            <Textarea
              placeholder="Write your review here..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              className="w-full mb-4"
            />
            <Button onClick={handleSubmit} className="bg-blue-600 text-white w-full">
              Submit Review
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
