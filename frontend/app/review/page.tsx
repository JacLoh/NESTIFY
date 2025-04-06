"use client";
<<<<<<< HEAD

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
=======
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Star, Home } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Review {
  id: number;
  propertyId: string;
  propertyName: string;
  rating: number;
  text: string;
  date: string;
}

interface Town {
  id: string;
  name: string;
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();
  
  const [towns, setTowns] = useState<Town[]>([]);
  
  // Edit review state
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editReviewId, setEditReviewId] = useState<number | null>(null);
  const [editRating, setEditRating] = useState(0);
  const [editText, setEditText] = useState("");
  
  // New review state
  const [isNewReviewDialogOpen, setIsNewReviewDialogOpen] = useState(false);
  const [selectedTown, setSelectedTown] = useState<string>("");
  const [newRating, setNewRating] = useState(0);
  const [newReviewText, setNewReviewText] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
>>>>>>> 007b537678bef5105c36711e9cd751675d734d07

    if (!token || !userId) {
      router.push("/login");
      return;
    }
    
    // Fetch towns for the town selector
    const fetchTowns = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/properties", {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        if (!response.ok) {
          throw new Error("Failed to fetch properties");
        }
        
        const data = await response.json();
        // Extract unique towns from properties
        // Extract unique towns from properties
        const townSet = new Set<string>();
        data.forEach((prop: any) => {
          if (typeof prop.town === 'string') {
            townSet.add(prop.town);
          }
        });
        
        const uniqueTowns = Array.from(townSet).map((town: string) => ({
          id: town,
          name: town
        }));
        
        setTowns(uniqueTowns);
      } catch (err) {
        console.error("Error fetching towns:", err);
      }
    };
    
    fetchTowns();

    // Fetch reviews from API
    const fetchReviews = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/reviews/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        if (!response.ok) {
          throw new Error("Failed to fetch reviews");
        }
        
        const data = await response.json();
        setReviews(data);
      } catch (err) {
        console.error("Error fetching reviews:", err);
        setError("Failed to load reviews");
        
        // Fallback to localStorage if API fails
        const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
        setReviews(storedReviews);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [router]);

  const handleEditReview = (review: Review) => {
    setEditReviewId(review.id);
    setEditRating(review.rating);
    setEditText(review.text);
    setIsEditDialogOpen(true);
  };
  
  const handleNewReview = () => {
    setNewRating(0);
    setNewReviewText("");
    setSelectedTown("");
    setIsNewReviewDialogOpen(true);
  };
  
  const handleSubmitNewReview = async () => {
    if (!selectedTown || newRating === 0 || !newReviewText.trim()) {
      return; // Validation failed
    }
    
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
      
      if (!token || !userId) {
        router.push("/login");
        return;
      }
      
      // Get town name for display
      const townName = selectedTown || "Unknown Town";
      
      // Submit review via API
      const response = await fetch("http://localhost:5000/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          town: selectedTown,
          userId,
          rating: newRating,
          content: newReviewText,
        }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to submit review");
      }
      
      // If API call succeeds, also update localStorage as fallback
      const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
      const newReview = {
        id: Date.now(),
        propertyId: "town-review",
        propertyName: townName,
        rating: newRating,
        text: newReviewText,
        date: new Date().toISOString(),
      };
      
      localStorage.setItem("reviews", JSON.stringify([...storedReviews, newReview]));
      
      // Refresh reviews list
      const reviewsResponse = await fetch(`http://localhost:5000/api/reviews/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      if (reviewsResponse.ok) {
        const data = await reviewsResponse.json();
        setReviews(data);
      }
      
      setIsNewReviewDialogOpen(false);
    } catch (err) {
      console.error("Error submitting review:", err);
      
      // Fallback to localStorage if API fails
      const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
      const newReview = {
        id: Date.now(),
        propertyId: "town-review",
        propertyName: selectedTown,
        rating: newRating,
        text: newReviewText,
        date: new Date().toISOString(),
      };
      
      localStorage.setItem("reviews", JSON.stringify([...storedReviews, newReview]));
      setReviews([...reviews, newReview as Review]);
      setIsNewReviewDialogOpen(false);
    }
  };

  const handleSaveEdit = async () => {
    if (!editReviewId) return;
    
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
      
      if (!token || !userId) {
        router.push("/login");
        return;
      }
      
      // Update review via API
      const response = await fetch(`http://localhost:5000/api/reviews/${editReviewId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          rating: editRating,
          content: editText,
        }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to update review");
      }
      
      // Update local state
      setReviews(reviews.map(review => 
        review.id === editReviewId 
          ? { ...review, rating: editRating, text: editText } 
          : review
      ));
      
      // Also update localStorage as fallback
      const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
      const updatedStoredReviews = storedReviews.map((review: Review) => 
        review.id === editReviewId 
          ? { ...review, rating: editRating, text: editText } 
          : review
      );
      localStorage.setItem("reviews", JSON.stringify(updatedStoredReviews));
      
      setIsEditDialogOpen(false);
    } catch (err) {
      console.error("Error updating review:", err);
      
      // Fallback to localStorage if API fails
      const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
      const updatedStoredReviews = storedReviews.map((review: Review) => 
        review.id === editReviewId 
          ? { ...review, rating: editRating, text: editText } 
          : review
      );
      localStorage.setItem("reviews", JSON.stringify(updatedStoredReviews));
      setReviews(updatedStoredReviews);
      setIsEditDialogOpen(false);
    }
  };

  const handleDeleteReview = async (id: number) => {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
      
      if (!token || !userId) {
        router.push("/login");
        return;
      }
      
      // Delete review via API
      const response = await fetch(`http://localhost:5000/api/reviews/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error("Failed to delete review");
      }
      
      // Update local state
      const filteredReviews = reviews.filter((review) => review.id !== id);
      setReviews(filteredReviews);
      
      // Also update localStorage as fallback
      const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
      const filteredStoredReviews = storedReviews.filter((review: Review) => review.id !== id);
      localStorage.setItem("reviews", JSON.stringify(filteredStoredReviews));
    } catch (err) {
      console.error("Error deleting review:", err);
      
      // Fallback to localStorage if API fails
      const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
      const filteredReviews = storedReviews.filter((review: Review) => review.id !== id);
      localStorage.setItem("reviews", JSON.stringify(filteredReviews));
      setReviews(filteredReviews);
    }
  };

  const formatDate = (dateString: string | number | Date) => {
    if (!dateString) return "Unknown Date";
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? "Unknown Date" : date.toLocaleDateString();
  };
  
  const totalReviews = reviews.length;
  const totalRating = reviews.reduce((sum, review) => sum + (review.rating || 0), 0);
  const averageRating =
    totalReviews > 0 ? (totalRating / totalReviews).toFixed(1) : "0.0";

<<<<<<< HEAD
  const handleDeleteReview = (id: any) => {
    const filteredReviews = reviews.filter((review) => review.id !== id);
    localStorage.setItem("reviews", JSON.stringify(filteredReviews));
    setReviews(filteredReviews);
  };
=======
  if (loading) return <p className="text-center py-10 text-lg">Loading reviews...</p>;
>>>>>>> 007b537678bef5105c36711e9cd751675d734d07

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">My Reviews</h2>
          <Button 
            onClick={handleNewReview}
            className="bg-primary hover:bg-primary/90"
          >
            Write New Review
          </Button>
        </div>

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
<<<<<<< HEAD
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
=======
              <div key={review.id} className="bg-white p-4 rounded-lg shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{review.propertyName}</span>
                  <span className="text-gray-500 text-sm">{formatDate(review.date)}</span>
                </div>
                <div className="flex mb-2">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index} className={index < review.rating ? "text-yellow-400" : "text-gray-300"}>★</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-3">{review.text}</p>
                
                <div className="flex justify-end space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleEditReview(review)}
                    className="flex items-center"
                  >
                    <Pencil className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    onClick={() => handleDeleteReview(review.id)}
                    className="flex items-center"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </Button>
                </div>
>>>>>>> 007b537678bef5105c36711e9cd751675d734d07
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No reviews yet. Write your first review!</p>
        )}
<<<<<<< HEAD

        {/* Back Button */}
        <div className="mt-4">
          <button
            onClick={() => router.back()}
            className="text-blue-500 hover:underline"
          >
            &larr; Go Back
          </button>
        </div>
=======
        
        {/* Edit Review Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Review</DialogTitle>
            </DialogHeader>
            
            <div className="py-4">
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button 
                    key={star} 
                    type="button"
                    onClick={() => setEditRating(star)}
                    className="focus:outline-none"
                  >
                    <Star 
                      className={`h-6 w-6 ${star <= editRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} 
                    />
                  </button>
                ))}
              </div>
              
              <Textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                placeholder="Write your review here..."
                className="w-full min-h-[100px]"
              />
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveEdit}>
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        
        {/* New Review Dialog */}
        <Dialog open={isNewReviewDialogOpen} onOpenChange={setIsNewReviewDialogOpen}>
          <DialogContent className="bg-white">
            <DialogHeader>
              <DialogTitle>Write a New Review</DialogTitle>
            </DialogHeader>
            
            <div className="py-4 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Select Town</label>
                <Select value={selectedTown} onValueChange={setSelectedTown}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a town" />
                  </SelectTrigger>
                  <SelectContent>
                    {towns.map((town) => (
                      <SelectItem key={town.id} value={town.id}>
                        {town.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Rating</label>
                <div className="flex mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button 
                      key={star} 
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="focus:outline-none"
                    >
                      <Star 
                        className={`h-6 w-6 ${star <= newRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} 
                      />
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Your Review</label>
                <Textarea
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="Write your review here..."
                  className="w-full min-h-[100px]"
                />
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsNewReviewDialogOpen(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleSubmitNewReview}
                disabled={!selectedTown || newRating === 0 || !newReviewText.trim()}
              >
                Submit Review
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
>>>>>>> 007b537678bef5105c36711e9cd751675d734d07
      </div>
    </div>
  );
}
