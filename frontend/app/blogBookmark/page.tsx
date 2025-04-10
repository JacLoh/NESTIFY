"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import BlogCard from "@/components/blog-card";
import { Blog } from "@/types/Blog";

export default function BlogBookmarksPage() {
  const [blogBookmarks, setBlogBookmarks] = useState<Blog[]>([]);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const userId = typeof window !== "undefined" ? localStorage.getItem("userId") : null;

  const fetchBookmarks = async () => {
    if (!token || !userId) {
      router.push("/login");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5001/api/blog-bookmarks/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch blog bookmarks");

      const data = await res.json();

      // Normalize image_url for consistent rendering
      const normalized = data.map((b: Blog) => ({
        ...b,
        image_url: b.image_url?.startsWith("http")
          ? b.image_url
          : `http://localhost:5001${b.image_url}`,
      }));

      setBlogBookmarks(normalized);
    } catch (err) {
      setError("Failed to load bookmarks.");
      console.error("Error fetching bookmarks:", err);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const handleBookmark = async (blogId: number) => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    if (!token || !userId) return;

    try {
      const res = await fetch("http://localhost:5001/api/blog-bookmarks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId, blogId }),
      });

      if (res.status === 409) {
        console.warn("Blog already bookmarked");
        return;
      }

      if (!res.ok) throw new Error("Failed to bookmark blog");
    } catch (err) {
      console.error("Bookmark failed:", err);
    }
  };

  const handleUnbookmark = async (blogId: number) => {
    if (!token || !userId) return;

    try {
      const res = await fetch("http://localhost:5001/api/blog-bookmarks", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId, blogId }),
      });

      if (!res.ok) throw new Error("Failed to remove bookmark");

      setBlogBookmarks((prev) => prev.filter((b) => b.blog_id !== blogId));
    } catch (err) {
      setError("Failed to remove blog bookmark.");
      console.error("Error unbookmarking:", err);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Bookmarked Blogs</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {blogBookmarks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogBookmarks.map((blog) => (
            <BlogCard
              key={blog.blog_id}
              blog={{ ...blog, id: blog.blog_id }}
              isBookmarked={true}
              showDeleteButton={true}
              onDeleteBookmark={handleUnbookmark}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 border rounded-lg">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No Bookmarked Blogs</h3>
          <p className="text-gray-500 mb-4">You haven't bookmarked any blogs yet.</p>
          <Link href="/blog">
            <Button className="bg-primary hover:bg-primary/90">Explore Blogs</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
