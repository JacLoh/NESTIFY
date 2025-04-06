"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Blog } from "@/types/Blog";
import BlogCard from "@/components/blog-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusCircle, FileImage, Loader2 } from "lucide-react";

export default function BlogPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bookmarkedBlogs, setBookmarkedBlogs] = useState<number[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  // New blog form state
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    // Fetch blogs
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        // This is a placeholder - in a real app, you would fetch from your API
        // const response = await fetch("http://localhost:5000/api/blogs");
        // const data = await response.json();
        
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
          },
          {
            id: 3,
            title: "Renovating on a Budget",
            type: "Home Improvement",
            description: "Learn how to transform your new home without breaking the bank with these cost-effective renovation ideas.",
            image_url: "/placeholder.jpg",
            user_id: 3,
            created_at: new Date().toISOString(),
            author_name: "Alex Wong"
          }
        ];
        
        setBlogs(mockBlogs);
        
        // Fetch bookmarked blogs
        // In a real app, you would fetch from your API
        // const bookmarkResponse = await fetch(`http://localhost:5000/api/blog-bookmarks/${userId}`);
        // const bookmarkData = await bookmarkResponse.json();
        // setBookmarkedBlogs(bookmarkData.map((bookmark: any) => bookmark.blog_id));
        
        // For now, let's use mock data
        setBookmarkedBlogs([]);
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setError("Failed to load blogs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [router]);

  const handleBookmark = async (blogId: number) => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    try {
      // In a real app, you would call your API
      // await fetch("http://localhost:5000/api/blog-bookmarks", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //     Authorization: `Bearer ${token}`,
      //   },
      //   body: JSON.stringify({ userId, blogId }),
      // });

      // For now, just update the local state
      setBookmarkedBlogs([...bookmarkedBlogs, blogId]);
      
      // Also update localStorage as fallback
      const bookmarkedBlogsIds = JSON.parse(localStorage.getItem("bookmarkedBlogs") || "[]");
      localStorage.setItem("bookmarkedBlogs", JSON.stringify([...bookmarkedBlogsIds, blogId]));
    } catch (err) {
      console.error("Error bookmarking blog:", err);
    }
  };

  const handleRemoveBookmark = async (blogId: number) => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    try {
      // In a real app, you would call your API
      // await fetch(`http://localhost:5000/api/blog-bookmarks/${userId}/${blogId}`, {
      //   method: "DELETE",
      //   headers: {
      //     Authorization: `Bearer ${token}`,
      //   },
      // });

      // For now, just update the local state
      setBookmarkedBlogs(bookmarkedBlogs.filter(id => id !== blogId));
      
      // Also update localStorage as fallback
      const bookmarkedBlogsIds = JSON.parse(localStorage.getItem("bookmarkedBlogs") || "[]");
      localStorage.setItem(
        "bookmarkedBlogs", 
        JSON.stringify(bookmarkedBlogsIds.filter((id: number) => id !== blogId))
      );
    } catch (err) {
      console.error("Error removing bookmark:", err);
    }
  };

  const handleSubmitBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    if (!title || !type || !description) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      setSubmitting(true);
      
      // In a real app, you would call your API
      // const response = await fetch("http://localhost:5000/api/blogs", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //     Authorization: `Bearer ${token}`,
      //   },
      //   body: JSON.stringify({
      //     title,
      //     type,
      //     description,
      //     image_url: imageUrl || "/placeholder.jpg",
      //     user_id: parseInt(userId),
      //   }),
      // });
      // const data = await response.json();
      
      // For now, just update the local state with a mock new blog
      const newBlog: Blog = {
        id: blogs.length + 1,
        title,
        type,
        description,
        image_url: imageUrl || "/placeholder.jpg",
        user_id: parseInt(userId),
        created_at: new Date().toISOString(),
        author_name: "You"
      };
      
      setBlogs([newBlog, ...blogs]);
      
      // Reset form
      setTitle("");
      setType("");
      setDescription("");
      setImageUrl("");
      setDialogOpen(false);
    } catch (err) {
      console.error("Error creating blog:", err);
      alert("Failed to create blog. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-[#0d263b]">Community Blog</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#0061e0] hover:bg-blue-700">
              <PlusCircle className="h-4 w-4 mr-2" />
              Create Post
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] bg-white">
            <DialogHeader>
              <DialogTitle>Create a New Blog Post</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmitBlog} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter a title for your post"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="type">Category</Label>
                <Select value={type} onValueChange={setType} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Housing Tips">Housing Tips</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="Home Improvement">Home Improvement</SelectItem>
                    <SelectItem value="Neighborhood Guide">Neighborhood Guide</SelectItem>
                    <SelectItem value="Property Market">Property Market</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Content</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write your blog post content here..."
                  className="min-h-[150px]"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="imageUrl">Image URL (optional)</Label>
                <div className="flex gap-2">
                  <Input
                    id="imageUrl"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Enter an image URL"
                  />
                  <Button type="button" variant="outline" size="icon">
                    <FileImage className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-gray-500">
                  Leave blank to use a default image
                </p>
              </div>
              
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Posting...
                    </>
                  ) : (
                    "Post Blog"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <span className="ml-2">Loading blogs...</span>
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
              isBookmarked={bookmarkedBlogs.includes(blog.id)}
              onBookmark={handleBookmark}
              onRemoveBookmark={handleRemoveBookmark}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="text-xl font-medium text-gray-700 mb-2">No Blogs Found</h3>
          <p className="text-gray-500 mb-6">Be the first to create a blog post!</p>
          <Button 
            className="bg-primary hover:bg-primary/90"
            onClick={() => setDialogOpen(true)}
          >
            Create Post
          </Button>
        </div>
      )}
    </div>
  );
}
