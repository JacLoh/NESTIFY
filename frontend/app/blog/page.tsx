"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Blog } from "@/types/Blog";
import BlogCard from "@/components/blog-card";
import { Button } from "@/components/ui/button";
import { Loader2, PlusCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const CATEGORY_OPTIONS = [
  "Housing Tips",
  "Home Improvement",
  "Neighborhood Guide",
];

export default function BlogPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [subCategory, setSubCategory] = useState<string>("");

  const [formErrors, setFormErrors] = useState({
    title: "",
    type: "",
    description: "",
  });

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const userId = typeof window !== "undefined" ? localStorage.getItem("userId") : null;

  useEffect(() => {
    if (!token || !userId) {
      router.push("/login");
      return;
    }

    const fetchBlogsAndBookmarks = async () => {
      try {
        setLoading(true);

        const [blogsRes, bookmarksRes] = await Promise.all([
          fetch("http://localhost:5001/api/blogs", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`http://localhost:5001/api/blog-bookmarks/${userId}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (!blogsRes.ok || !bookmarksRes.ok) throw new Error("Failed to fetch");

        const blogsData = await blogsRes.json();
        const bookmarkData = await bookmarksRes.json();

        setBlogs(blogsData);
        setBookmarkedIds(bookmarkData.map((b: Blog) => b.blog_id));
      } catch (err) {
        setError("Failed to load blogs or bookmarks.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogsAndBookmarks();
  }, [router]);

  const handleSubmitBlog = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !userId) return;

    const errors: any = {};
    if (!title) errors.title = "Title is required";
    if (!type) errors.type = "Please select a category";
    if (!description) errors.description = "Content is required";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      setSubmitting(true);

      const formData = new FormData();
      formData.append("userId", userId);
      formData.append("title", title);
      formData.append("type", type);
      formData.append("description", description);
      if (imageFile) formData.append("image", imageFile);

      const res = await fetch("http://localhost:5001/api/blogs", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to create blog");

      const { blog_id } = await res.json();
      const newBlogRes = await fetch(`http://localhost:5001/api/blogs/${blog_id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const newBlog = await newBlogRes.json();

      setBlogs((prev) => [newBlog, ...prev]);
      setDialogOpen(false);
      setTitle("");
      setType("");
      setDescription("");
      setImageFile(null);
    } catch (err) {
      alert("Failed to create blog.");
    } finally {
      setSubmitting(false);
    }
  };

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
  
      if (res.status === 409) return; // Already bookmarked
      if (!res.ok) throw new Error("Failed to bookmark blog");
  
      // ✅ Update UI
      setBookmarkedIds((prev) => [...prev, blogId]);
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

      if (res.ok) {
        setBookmarkedIds((prev) => prev.filter((id) => id !== blogId));
      }
    } catch (err) {
      console.error("Failed to unbookmark blog");
    }
  };

  const filteredBlogs = subCategory
    ? blogs.filter((b) => b.type === subCategory)
    : blogs;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold text-[#0d263b]">Community Blog</h1>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                Sort By: {subCategory || "Categories"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Select Category</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  {CATEGORY_OPTIONS.map((opt) => (
                    <DropdownMenuItem
                      key={opt}
                      onClick={() => setSubCategory(opt)}
                    >
                      {opt}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuContent>
          </DropdownMenu>

          {subCategory && (
            <Button
              variant="ghost"
              className="text-sm text-blue-600 hover:underline"
              onClick={() => setSubCategory("")}
            >
              Go Back to All Blogs
            </Button>
          )}

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#0061e0] hover:bg-blue-700 flex items-center gap-2">
                <PlusCircle className="h-5 w-5" />
                Create Blog
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] bg-white">
              <DialogHeader>
                <DialogTitle>Create a New Blog Post</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmitBlog} encType="multipart/form-data" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                  {formErrors.title && (
                    <p className="text-sm text-red-500">{formErrors.title}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Category</Label>
                  <select
                    id="type"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full border border-gray-300 rounded p-2"
                  >
                    <option value="" disabled>Select a category</option>
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  {formErrors.type && (
                    <p className="text-sm text-red-500">{formErrors.type}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Content</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                  {formErrors.description && (
                    <p className="text-sm text-red-500">{formErrors.description}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">Upload Image</Label>
                  <Input
                    id="image"
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  />
                </div>

                <DialogFooter className="mt-4">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Posting...</> : "Post Blog"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <span className="ml-2">Loading blogs...</span>
        </div>
      ) : error ? (
        <div className="text-center py-12 bg-red-50 rounded-md border border-red-200">
          <h3 className="text-xl font-medium text-red-700 mb-2">Error</h3>
          <p className="text-red-500">{error}</p>
        </div>
      ) : filteredBlogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
            <BlogCard
              key={blog.blog_id}
              blog={{ ...blog, id: blog.blog_id }}
              isBookmarked={bookmarkedIds.includes(blog.blog_id)}
              onBookmark={handleBookmark}
              onRemoveBookmark={handleUnbookmark}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-md border border-gray-200">
          <h3 className="text-xl font-medium text-gray-700 mb-2">No Blogs Found</h3>
          <p className="text-gray-500 mb-6">Try selecting a different category or create a new blog.</p>
          <Button onClick={() => setDialogOpen(true)} className="bg-primary hover:bg-primary/90">Create Post</Button>
        </div>
      )}
    </div>
  );
}