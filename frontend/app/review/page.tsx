"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { format } from "date-fns";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const searchParams = useSearchParams();
  const propertyId = searchParams.get("propertyId");
  const router = useRouter();

  useEffect(() => {
    const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
    // If a propertyId is provided, filter reviews for that property only
    if (propertyId) {
      const filtered = storedReviews.filter(
        (review: any) => review.propertyId === propertyId
      );
      setReviews(filtered);
    } else {
      setReviews(storedReviews);
    }
  }, [propertyId]);

  const totalReviews = reviews.length;
  const totalRating = reviews.reduce((sum, review) => sum + (review.rating || 0), 0);
  const averageRating =
    totalReviews > 0 ? (totalRating / totalReviews).toFixed(1) : "0.0";

  const handleDeleteReview = (id: any) => {
    const filteredReviews = reviews.filter((review) => review.id !== id);
    localStorage.setItem("reviews", JSON.stringify(filteredReviews));
    setReviews(filteredReviews);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Average Reviews</h2>

        {/* Average Rating Section */}
        <div className="flex items-center mb-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <span
              key={index}
              className={
                index < Math.round(Number(averageRating))
                  ? "text-yellow-400"
                  : "text-gray-300"
              }
            >
              ★
            </span>
          ))}
          <span className="ml-2 text-gray-600">
            {averageRating} rating of {totalReviews} reviews
          </span>
        </div>

        {/* Reviews List */}
        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center"
              >
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-purple-700">👤</span>
                    <span className="font-semibold">{review.propertyName}</span>
                    <span className="text-gray-500 text-sm">
                      {review.date
                        ? format(new Date(review.date), "MM/dd/yyyy")
                        : "Unknown Date"}
                    </span>
                  </div>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <span
                        key={index}
                        className={
                          index < review.rating ? "text-yellow-400" : "text-gray-300"
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-600">{review.text}</p>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => handleDeleteReview(review.id)}
                  className="text-white p-2 rounded-full transition-all transform hover:scale-110"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No reviews yet.</p>
        )}

        {/* Back Button */}
        <div className="mt-4">
          <button
            onClick={() => router.back()}
            className="text-blue-500 hover:underline"
          >
            &larr; Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
