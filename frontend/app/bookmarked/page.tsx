"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2, Home, BookOpen, BookmarkCheck } from "lucide-react";
import BlogCard from "@/components/blog-card";
import { Blog } from "@/types/Blog";

interface Property {
  id: number;
  title: string;
  // ...
}

export default function BookmarkedPage() {
  const [propertyBookmarks, setPropertyBookmarks] = useState<Property[]>([]);
  const [blogBookmarks, setBlogBookmarks] = useState<Blog[]>([]);
  const [propertyError, setPropertyError] = useState<string | null>(null);
  const [blogError, setBlogError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("properties");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    // Fetch property bookmarks
    const fetchPropertyBookmarks = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/bookmarks/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) throw new Error("Failed to fetch property bookmarks");
        const data = await res.json();
        setPropertyBookmarks(data);
        
        // Also update localStorage as fallback
        const bookmarkedIds = data.map((prop: Property) => prop.id);
        localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarkedIds));
      } catch (err) {
        setPropertyError("Failed to load property bookmarks");
        
        // Try to load from localStorage as fallback
        const bookmarkedIds = JSON.parse(localStorage.getItem("bookmarkedProperties") || "[]");
        if (bookmarkedIds.length > 0) {
          // Fetch properties by IDs
          try {
            const promises = bookmarkedIds.map((id: number) => 
              fetch(`http://localhost:5000/api/properties/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
              }).then(res => res.json())
            );
            
            const properties = await Promise.all(promises);
            setPropertyBookmarks(properties);
          } catch (fetchErr) {
            console.error("Error fetching bookmarked properties:", fetchErr);
          }
        }
      }
    };

    // Fetch blog bookmarks
    const fetchBlogBookmarks = async () => {
      try {
        // In a real app, you would fetch from your API
        // const res = await fetch(`http://localhost:5000/api/blog-bookmarks/${userId}`, {
        //   headers: { Authorization: `Bearer ${token}` },
        // });
        // if (!res.ok) throw new Error("Failed to fetch blog bookmarks");
        // const data = await res.json();
        // setBlogBookmarks(data);
        
        // For now, let's use mock data or localStorage
        const bookmarkedBlogIds = JSON.parse(localStorage.getItem("bookmarkedBlogs") || "[]");
        
        if (bookmarkedBlogIds.length > 0) {
          // In a real app, you would fetch blogs by IDs from your API
          // For now, let's use mock data
          const mockBlogs: Blog[] = [
            {
              id: 1,
              title: "Finding Your Dream Home",
              type: "Housing Tips",
              description: "Tips and tricks for first-time home buyers looking to find their perfect property in Singapore's competitive market.",
              image_url: "/placeholder.jpg",
              user_id: 1,
              created_at: new Date().toISOString(),
              author_name: "Jane Doe"
            },
            {
              id: 2,
              title: "Understanding HDB Grants",
              type: "Finance",
              description: "A comprehensive guide to all the HDB grants available for first-time buyers and how to apply for them.",
              image_url: "/placeholder.jpg",
              user_id: 2,
              created_at: new Date().toISOString(),
              author_name: "John Smith"
            }
          ];
          
          // Filter to only include bookmarked blogs
          const bookmarkedBlogs = mockBlogs.filter(blog => bookmarkedBlogIds.includes(blog.id));
          setBlogBookmarks(bookmarkedBlogs);
        }
      } catch (err) {
        setBlogError("Failed to load blog bookmarks");
        console.error("Error fetching bookmarked blogs:", err);
      }
    };

    fetchPropertyBookmarks();
    fetchBlogBookmarks();
  }, [router]);
  
  const handleRemovePropertyBookmark = async (propertyId: number) => {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
      
      if (!token || !userId) {
        router.push("/login");
        return;
      }
      
      // Since the backend doesn't have a DELETE endpoint for bookmarks,
      // we'll just update the UI and localStorage
      // In a real app, you would call your API to remove the bookmark
      
      // Update local state
      const updatedBookmarks = propertyBookmarks.filter(bookmark => bookmark.id !== propertyId);
      setPropertyBookmarks(updatedBookmarks);
      
      // Update localStorage
      const bookmarkedIds = updatedBookmarks.map(prop => prop.id);
      localStorage.setItem("bookmarkedProperties", JSON.stringify(bookmarkedIds));
      
      // Notify the user
      alert("Property removed from bookmarks. Note: Due to backend limitations, the bookmark will reappear after page refresh. This will be fixed in a future update.");
    } catch (err) {
      console.error("Error removing property bookmark:", err);
    }
  };

  const handleRemoveBlogBookmark = async (blogId: number) => {
    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
      
      if (!token || !userId) {
        router.push("/login");
        return;
      }
      
      // In a real app, you would call your API
      // await fetch(`http://localhost:5000/api/blog-bookmarks/${userId}/${blogId}`, {
      //   method: "DELETE",
      //   headers: {
      //     Authorization: `Bearer ${token}`,
      //   },
      // });

      // Update local state
      const updatedBookmarks = blogBookmarks.filter(bookmark => bookmark.id !== blogId);
      setBlogBookmarks(updatedBookmarks);
      
      // Also update localStorage
      const bookmarkedBlogIds = JSON.parse(localStorage.getItem("bookmarkedBlogs") || "[]");
      localStorage.setItem(
        "bookmarkedBlogs", 
        JSON.stringify(bookmarkedBlogIds.filter((id: number) => id !== blogId))
      );
    } catch (err) {
      console.error("Error removing blog bookmark:", err);
    }
  };

  // Remove bookmark
  const handleRemoveBookmark = async (propertyId: number) => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    if (!token || !userId) {
      router.push("/login");
      return;
    }
  
    try {
      const res = await fetch("http://localhost:5000/api/bookmarks", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId, propertyId }),
      });
  
      if (!res.ok) {
        throw new Error("Failed to remove bookmark");
      }
  
      setBookmarks((prev) => prev.filter((item) => item.id !== propertyId));
    } catch (error) {
      console.error("Error removing bookmark:", error);
      setError("Could not remove bookmark. Please try again.");
    }
  };
  

  return (
    <div className="container mx-auto px-4 py-8">
<<<<<<< HEAD
      <h1 className="text-2xl font-bold mb-6">Bookmarked Properties</h1>
      {error && <p className="text-red-500">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bookmarks.map((property) => (
          <div key={property.id} className="relative border rounded p-4">
            <PropertyCard location={""} town={""} price={0} image_url={""} type={""} {...property} />
            {/* Cute dustbin (trash) icon button */}
            <button
              onClick={() => handleRemoveBookmark(property.id)}
              className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600"
            >
              {/* Example trash icon (SVG) */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 16 16"
                className="w-4 h-4"
              >
                <path d="M2.5 4.5A.5.5 0 0 1 3 4h10a.5.5 0 0 1 .5.5V5H2v-.5zM3 5h10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5zm3 3.5a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0v-3zm3 0a.5.5 0 1 0-1 0v3a.5.5 0 0 0 1 0v-3z" />
              </svg>
            </button>
          </div>
        ))}
      </div>
=======
      <h1 className="text-2xl font-bold mb-6">My Bookmarks</h1>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
          <TabsTrigger value="properties" className="flex items-center gap-2">
            <Home className="h-4 w-4" />
            Properties
          </TabsTrigger>
          <TabsTrigger value="blogs" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            Blogs
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="properties" className="mt-6">
          {propertyError && <p className="text-red-500 mb-4">{propertyError}</p>}
          
          {propertyBookmarks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {propertyBookmarks.map((property) => (
                <div key={property.id} className="border rounded-lg overflow-hidden shadow-md bg-white relative group">
                  <div className="relative">
                    <Link href={`/property/${property.id}`}>
                      <img src={property.image_url} alt={property.title} className="w-full h-48 object-cover" />
                    </Link>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleRemovePropertyBookmark(property.id);
                      }}
                      className="absolute top-2 right-2 bg-white/80 hover:bg-white/90 rounded-full"
                    >
                      <BookmarkCheck className="h-5 w-5 text-blue-600" />
                    </Button>
                  </div>
                  <div className="p-4">
                    <h2 className="text-xl font-semibold mb-1">{property.title}</h2>
                    <p className="text-sm text-gray-500 mb-1">{property.location}, {property.town}</p>
                    <p className="text-sm text-gray-500 mb-1">Type: {property.type}</p>
                    <p className="text-lg font-bold text-blue-600 mb-3">${property.price.toLocaleString()}</p>
                    
                    <Link href={`/property/${property.id}`} className="text-sm text-blue-600 hover:underline">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-xl font-medium text-gray-700 mb-2">No Bookmarked Properties</h3>
              <p className="text-gray-500 mb-6">You haven't bookmarked any properties yet.</p>
              <Link href="/discover">
                <Button className="bg-primary hover:bg-primary/90">
                  Discover Properties
                </Button>
              </Link>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="blogs" className="mt-6">
          {blogError && <p className="text-red-500 mb-4">{blogError}</p>}
          
          {blogBookmarks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogBookmarks.map((blog) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                  isBookmarked={true}
                  onRemoveBookmark={handleRemoveBlogBookmark}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-xl font-medium text-gray-700 mb-2">No Bookmarked Blogs</h3>
              <p className="text-gray-500 mb-6">You haven't bookmarked any blogs yet.</p>
              <Link href="/blog">
                <Button className="bg-primary hover:bg-primary/90">
                  Explore Blogs
                </Button>
              </Link>
            </div>
          )}
        </TabsContent>
      </Tabs>
>>>>>>> 007b537678bef5105c36711e9cd751675d734d07
    </div>
  );
}