"use client";
import { useState, useEffect } from "react";
import { Star, User } from "lucide-react"; // Icons for styling

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [averageRating, setAverageRating] = useState(0);

  useEffect(() => {
    const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
    if (storedReviews.length > 0) {
      setReviews(storedReviews);

      // Calculate average rating
      const totalRating = storedReviews.reduce((sum : number, review : any) => sum + review.rating, 0);
      setAverageRating(totalRating / storedReviews.length);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto">
        
        {/* Review Header */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold mb-1">Thousands of Reviews</h2>
            <div className="flex items-center text-yellow-500">
              {Array(5).fill(0).map((_, i) => (
                <Star key={i} size={20} fill={i < Math.round(averageRating) ? "gold" : "lightgray"} stroke="none" />
              ))}
              <span className="ml-2 text-gray-600">{averageRating.toFixed(1)} rating of {reviews.length} reviews</span>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <div key={review.id} className="bg-white p-4 rounded-lg shadow-md">
                {/* User Info */}
                <div className="flex items-center space-x-3 mb-2">
                  <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                    <User size={20} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{review.propertyName}</p>
                    <p className="text-sm text-gray-500">{new Date(review.id).toLocaleDateString()}</p>
                  </div>
                </div>

                {/* Star Rating */}
                <div className="flex text-yellow-500 mb-2">
                  {Array(5).fill(0).map((_, i) => (
                    <Star key={i} size={18} fill={i < review.rating ? "gold" : "lightgray"} stroke="none" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-700">{review.text}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center w-full">No reviews yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
