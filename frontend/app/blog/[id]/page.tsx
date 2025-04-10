"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Blog } from "@/types/Blog";

export default function BlogDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const editable = searchParams.get("editable") === "true";

  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editType, setEditType] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editImageUrl, setEditImageUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [titleError, setTitleError] = useState("");
  const [typeError, setTypeError] = useState("");
  const [descriptionError, setDescriptionError] = useState("");
  const [imageUrlError, setImageUrlError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const uid = localStorage.getItem("userId");
    const role = localStorage.getItem("role");

    if (!token || !uid) {
      router.push("/login");
      return;
    }

    setCurrentUserId(parseInt(uid));
    setUserRole(role);

    const fetchBlog = async () => {
      try {
        const response = await fetch(`http://localhost:5001/api/blogs/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) throw new Error("Failed to fetch blog.");

        const blogData = await response.json();
        setBlog(blogData);
        setEditTitle(blogData.title || "");
        setEditType(blogData.type || "");
        setEditDescription(blogData.description || "");
        setEditImageUrl(blogData.image_url || "");
        setImagePreview(
          blogData.image_url?.startsWith("http")
            ? blogData.image_url
            : `http://localhost:5001${blogData.image_url}`
        );
      } catch (err) {
        setError("Error loading blog data.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id, router]);

  const handleDelete = async () => {
    if (!blog) return;
    const confirmed = window.confirm("Are you sure you want to delete this blog?");
    if (!confirmed) return;

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      const response = await fetch(
        `http://localhost:5001/api/blogs/${blog.blog_id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!response.ok) throw new Error("Failed to delete blog.");

      alert("Blog deleted successfully.");
      router.push("/blog");
    } catch (err) {
      console.error(err);
      alert("An error occurred while deleting the blog.");
    }
  };

  const handleUpdate = async () => {
    let hasError = false;
    setTitleError("");
    setTypeError("");
    setDescriptionError("");
    setImageUrlError("");

    if (!editTitle.trim()) {
      setTitleError("Title is required.");
      hasError = true;
    }
    if (!editType.trim()) {
      setTypeError("Please select a category.");
      hasError = true;
    }
    if (!editDescription.trim()) {
      setDescriptionError("Description is required.");
      hasError = true;
    }

    if (hasError) return;

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      const formData = new FormData();
      formData.append("title", editTitle);
      formData.append("type", editType);
      formData.append("description", editDescription);

      if (imageFile) {
        formData.append("image", imageFile); // Backend should expect `image`
      } else {
        formData.append("image_url", editImageUrl); // Fallback to URL
      }

      const response = await fetch(
        `http://localhost:5001/api/blogs/${blog.blog_id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (!response.ok) throw new Error("Failed to update blog.");

      const updated = await response.json();
      setBlog(updated);
      setIsEditing(false);
      alert("Blog updated successfully.");
    } catch (err) {
      console.error(err);
      alert("An error occurred while updating the blog.");
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  if (loading) {
    return <p className="text-center py-10 text-lg">Loading...</p>;
  }

  if (error || !blog) {
    return (
      <p className="text-red-500 text-center py-10">
        {error || "Blog not found"}
      </p>
    );
  }

  const isOwner = blog?.user_id === currentUserId;
  const isAdmin = userRole === "admin";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white shadow-md rounded-lg p-6">
        {/* Header Row */}
        <div className="flex items-center justify-between mb-5">
          <div>
            {!isEditing ? (
              <>
                <h1 className="text-3xl font-bold text-gray-800">{blog.title}</h1>
                <p className="text-sm text-gray-500 mt-1">
                  {new Date(blog.created_at).toLocaleString()}
                </p>
              </>
            ) : (
              <div className="mb-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title
                </label>
                <input
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                {titleError && <p className="text-red-500 text-sm mt-1">{titleError}</p>}
              </div>
            )}
          </div>

          <div className="space-x-2">
            {editable && (isOwner || isAdmin) && !isEditing && (
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                Edit
              </Button>
            )}
            {editable && (isOwner || isAdmin) && !isEditing && (
              <Button
                variant="destructive"
                onClick={handleDelete}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </Button>
            )}
            {isEditing && (
              <>
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button onClick={handleUpdate}>Save</Button>
              </>
            )}
          </div>
        </div>

        {/* Image */}
        {!isEditing ? (
          <img
            src={
              blog.image_url
                ? blog.image_url.startsWith("http")
                  ? blog.image_url
                  : `http://localhost:5001${blog.image_url}`
                : "/placeholder.jpg"
            }
            alt={blog.title ?? "Blog image"}
            className="w-full h-48 object-cover rounded-t mb-6"
          />
        ) : (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Upload Image
            </label>
            <input type="file" accept="image/*" onChange={handleImageChange} />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-48 object-cover rounded mt-2"
              />
            )}
          </div>
        )}

        {/* Category */}
        {!isEditing ? (
          <p className="text-sm text-blue-600 font-semibold mb-4">{blog.type}</p>
        ) : (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              className="w-full border border-gray-300 rounded px-3 py-2"
              value={editType}
              onChange={(e) => setEditType(e.target.value)}
            >
              <option value="">Select category</option>
              <option value="Housing Tips">Housing Tips</option>
              <option value="Home Improvement">Home Improvement</option>
              <option value="Neighborhood Guide">Neighborhood Guide</option>
            </select>
            {typeError && <p className="text-red-500 text-sm mt-1">{typeError}</p>}
          </div>
        )}

        {/* Description */}
        {!isEditing ? (
          <p className="text-base leading-relaxed text-gray-700 whitespace-pre-wrap">
            {blog.description}
          </p>
        ) : (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              className="w-full border border-gray-300 rounded px-3 py-2 min-h-[80px]"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
            ></textarea>
            {descriptionError && (
              <p className="text-red-500 text-sm mt-1">{descriptionError}</p>
            )}
          </div>
        )}

        {!isEditing && (
          <div className="mt-6">
            <Link href="/blog">
              <Button variant="outline">Back to Blogs</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
