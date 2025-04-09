"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Blog } from "@/types/Blog";
import BlogCard from "@/components/blog-card";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import Link from "next/link";

// Dialog components
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

export default function MyBlogsPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    const fetchUserBlogs = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:5000/api/blogs/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          const errText = await res.text();
          throw new Error(errText);
        }

        const data = await res.json();
        setBlogs(data);
      } catch (err) {
        console.error("Error fetching user blogs:", err);
        setError("Failed to load your blogs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserBlogs();
  }, [router]);

  const handleDelete = async () => {
    if (!selectedBlog) return;
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/blogs/${selectedBlog.blog_id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!response.ok) {
        const errText = await response.text();
        console.error("Error deleting blog:", errText);
        throw new Error("Failed to delete blog");
      }

      setBlogs((prev) => prev.filter((b) => b.blog_id !== selectedBlog.blog_id));
      setDeleteDialogOpen(false);
      setSelectedBlog(null);
    } catch (err) {
      console.error(err);
      alert("Failed to delete blog. Please try again.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-[#0d263b]">My Blogs</h1>
        <Link href="/blog">
          <Button className="bg-[#0061e0] hover:bg-blue-700">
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
        <div className="text-center py-12 bg-red-50 rounded-md border border-red-200">
          <h3 className="text-xl font-medium text-red-700 mb-2">Error</h3>
          <p className="text-red-500">{error}</p>
        </div>
      ) : blogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <BlogCard
              key={blog.blog_id}
              blog={{ ...blog, id: blog.blog_id }}
              // onSelect={(b : any) => setSelectedBlog(b)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-md border border-gray-200">
          <h3 className="text-xl font-medium text-gray-700 mb-2">No Blogs Found</h3>
          <p className="text-gray-500 mb-6">
            You haven't created any blog posts yet.
          </p>
          <Link href="/blog">
            <Button className="bg-primary hover:bg-primary/90">
              Create Your First Blog
            </Button>
          </Link>
        </div>
      )}

      {/* Blog Details Modal */}
      {selectedBlog && (
        <Dialog
          open={Boolean(selectedBlog)}
          onOpenChange={(open) => {
            if (!open) setSelectedBlog(null);
          }}
        >
          <DialogContent className="sm:max-w-[600px] bg-white">
            <DialogHeader>
              <DialogTitle>{selectedBlog.title}</DialogTitle>
            </DialogHeader>
            <div className="mb-4">
              <img
                src={selectedBlog.image_url}
                alt={selectedBlog.title}
                className="w-full h-80 object-cover rounded"
              />
            </div>
            <p className="text-sm text-gray-500 mb-2">
              {new Date(selectedBlog.created_at).toLocaleString()}
            </p>
            <p className="text-base text-gray-700 whitespace-pre-wrap">
              {selectedBlog.description}
            </p>
            {selectedBlog.content && (
              <p className="mt-4 text-base text-gray-700 whitespace-pre-wrap">
                {selectedBlog.content}
              </p>
            )}

            <DialogFooter className="mt-6">
              <Button
                onClick={() => setDeleteDialogOpen(true)}
                className="bg-red-600 hover:bg-red-700 mr-2"
              >
                Delete
              </Button>
              <Button onClick={() => setSelectedBlog(null)} variant="outline">
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="bg-white">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
          </DialogHeader>
          <p className="text-gray-600 my-4">
            Are you sure you want to delete this blog post? This action cannot
            be undone.
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Delete Blog
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
