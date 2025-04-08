"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Blog } from "@/types/Blog";
import BlogCard from "@/components/blog-card";
import { Button } from "@/components/ui/button";
import { Loader2, PlusCircle } from "lucide-react";

// We replace the Select with a nested dropdown approach
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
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

// Our category list
const CATEGORY_OPTIONS = [
  "Housing Tips",
  "Finance",
  "Home Improvement",
  "Neighborhood Guide",
  "Property Market",
];

// Sort or category states
type SortKey = "oldest" | "newest" | "category";

export default function BlogPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Dialog for creating a new blog
  const [dialogOpen, setDialogOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Sort states
  const [sortKey, setSortKey] = useState<SortKey>("newest"); // default: newest first
  const [subCategory, setSubCategory] = useState<string>(""); // set if sortKey == "category"

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:5000/api/blogs", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          throw new Error("Failed to fetch blogs");
        }
        const data = await res.json();
        setBlogs(data);
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setError("Failed to load blogs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [router]);

  // Create a new blog
  const handleSubmitBlog = async (e: FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }
    if (!title || !type || !description) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("http://localhost:5000/api/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId: parseInt(userId, 10),
          title,
          type,
          description,
          image_url: imageUrl || "/placeholder.jpg",
        }),
      });
      if (!res.ok) {
        throw new Error("Failed to create blog");
      }

      // Newly created blog
      const { blog_id } = await res.json();
      const newBlogRes = await fetch(`http://localhost:5000/api/blogs/${blog_id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!newBlogRes.ok) {
        throw new Error("Failed to fetch newly created blog");
      }
      const newBlogData = await newBlogRes.json();

      setBlogs((prev) => [newBlogData, ...prev]);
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

  // Compute final list of blogs to display
  const processedBlogs = (() => {
    if (sortKey === "category" && subCategory) {
      // Filter for only that subCategory
      return blogs.filter((b) => b.type === subCategory);
    } else if (sortKey === "oldest") {
      // Asc date
      return [...blogs].sort(
        (a, b) =>
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
      );
    } else {
      // newest first
      return [...blogs].sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }
  })();

  // Handlers for your nested dropdown
  const handleSortOldest = () => {
    setSortKey("oldest");
    setSubCategory("");
  };
  const handleSortNewest = () => {
    setSortKey("newest");
    setSubCategory("");
  };
  const handleOpenCategorySubmenu = () => {
    setSortKey("category");
    // subCategory is chosen in the sub menu items
  };
  const handleSubCategoryClick = (category: string) => {
    setSortKey("category");
    setSubCategory(category);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold text-[#0d263b]">Community Blog</h1>

        {/* Our nested dropdown using DropdownMenu / DropdownMenuSub */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                Sort By:{" "}
                {sortKey === "oldest"
                  ? "Oldest to Newest"
                  : sortKey === "newest"
                  ? "Newest to Oldest"
                  : subCategory
                  ? `${subCategory}`
                  : "Category"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={handleSortOldest}>
                Oldest to Newest
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleSortNewest}>
                Newest to Oldest
              </DropdownMenuItem>

              <DropdownMenuSeparator />
              {/* Submenu for categories */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger onMouseEnter={handleOpenCategorySubmenu}>
                  Category
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  {CATEGORY_OPTIONS.map((opt) => (
                    <DropdownMenuItem
                      key={opt}
                      onClick={() => handleSubCategoryClick(opt)}
                    >
                      {opt}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Create Blog Button */}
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
                  <select
                    id="type"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full border border-gray-300 rounded p-2"
                    required
                  >
                    <option value="" disabled>
                      Select a category
                    </option>
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Content</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Write your blog post content here..."
                    className="min-h-[120px]"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imageUrl">Image URL (optional)</Label>
                  <Input
                    id="imageUrl"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Enter an image URL"
                  />
                  <p className="text-xs text-gray-500">
                    Leave blank to use a default image
                  </p>
                </div>
                <DialogFooter className="mt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                  >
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
      </div>

      {/* Blog List */}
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
      ) : processedBlogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processedBlogs.map((blog) => (
            <BlogCard key={blog.blog_id} blog={{ ...blog, id: blog.blog_id }} onSelect={function (b: any): void {
              throw new Error("Function not implemented.");
            } } />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-md border border-gray-200">
          <h3 className="text-xl font-medium text-gray-700 mb-2">
            No Blogs Found
          </h3>
          <p className="text-gray-500 mb-6">
            Be the first to create a blog post!
          </p>
          <Button
            onClick={() => setDialogOpen(true)}
            className="bg-primary hover:bg-primary/90"
          >
            Create Post
          </Button>
        </div>
      )}
    </div>
  );
}


