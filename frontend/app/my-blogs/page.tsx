"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Blog } from "@/types/Blog";
import BlogCard from "@/components/blog-card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Loader2 } from "lucide-react";
import Link from "next/link";

export default function MyBlogsPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    // Fetch user's blogs
    const fetchUserBlogs = async () => {
      try {
        setLoading(true);
        // In a real app, you would fetch from your API
        // const response = await fetch(`http://localhost:5000/api/blogs/user/${userId}`, {
        //   headers: { Authorization: `Bearer ${token}` },
        // });
        // if (!response.ok) throw new Error("Failed to fetch blogs");
        // const data = await response.json();
        // setBlogs(data);
        
        // For now, let's use mock data
        const mockBlogs: Blog[] = [
          {
            id: 4,
            title: "My Experience Buying a Resale Flat",
            type: "Personal Experience",
            description: "I recently went through the process of buying a resale flat in Singapore, and I wanted to share my experience with others who might be considering the same path.",
            image_url: "/placeholder.jpg",
            user_id: parseInt(userId),
            created_at: new Date().toISOString(),
            author_name: "You"
          },
          {
            id: 5,
            title: "5 Things I Wish I Knew Before Buying My First Home",
            type: "Housing Tips",
            description: "After going through the home buying process, there are several things I wish someone had told me beforehand. Here are my top 5 lessons learned.",
            image_url: "/placeholder.jpg",
            user_id: parseInt(userId),
            created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
            author_name: "You"
          }
        ];
        
        setBlogs(mockBlogs);
      } catch (err) {
        console.error("Error fetching user blogs:", err);
        setError("Failed to load your blogs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserBlogs();
  }, [router]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-[#0d263b]">My Blogs</h1>
        <Link href="/blog">
          <Button className="bg-[#0061e0] hover:bg-blue-700">
            <PlusCircle className="h-4 w-4 mr-2" />
            Create New Blog
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <span className="ml-2">Loading your blogs...</span>
        </div>
      ) : error ? (
        <div className="text-center py-12 bg-red-50 rounded-lg border border-red-200">
          <h3 className="text-xl font-medium text-red-700 mb-2">Error</h3>
          <p className="text-red-500">{error}</p>
        </div>
      ) : blogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              showBookmarkButton={false}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="text-xl font-medium text-gray-700 mb-2">No Blogs Found</h3>
          <p className="text-gray-500 mb-6">You haven't created any blog posts yet.</p>
          <Link href="/blog">
            <Button className="bg-primary hover:bg-primary/90">
              Create Your First Blog
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
