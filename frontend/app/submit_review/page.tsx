"use client";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import toast from "react-hot-toast";

export default function SubmitReviewPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const propertyId = searchParams.get("propertyId");
  interface Property {
    id?: string;
    title: string;
  }
  
  const [property, setProperty] = useState<Property | null>(null);
  useEffect(() => {
    if(!propertyId)
    {
      router.push("/");
      return;
    }

    const storedProperties = [
      { id: "1", title: "Pearl St, 98, 121 Pearl St, Apt 4" },
      { id: "2", title: "Madison Ave, Apt 4B" },
      { id: "3", title: "Park Ave, Apt 7C" },
      { id: "4", title: "5th Ave, Penthouse" }
    ];

    const selectedProperty = storedProperties.find((p) => p.id ===propertyId);
    if(selectedProperty)
    {
      setProperty(selectedProperty);
    }
    else
    {
      setProperty({title : "Unknown Property"});
    }


  } , [propertyId]);

  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!propertyId) {
      router.push("/"); // Redirect if propertyId is missing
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
      propertyName: property?.title || "Unknown Property",  
      rating, 
      text: reviewText, 
      date: new Date().toISOString(), // ✅ Store current date properly
      id: Date.now()
    };
  
    const updatedReviews = [...storedReviews, newReview];
    localStorage.setItem("reviews", JSON.stringify(updatedReviews));
  
    setReviewText("");
    setRating(0);
    toast.success("Review submitted successfully!");
  
    router.push("/review"); // ✅ Redirect to reviews page after submission
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">Submit Your Review</h1>

        {submitted ? (
          <p className="text-green-600 text-lg">Feedback submitted! Redirecting...</p>
        ) : (
          <>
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


