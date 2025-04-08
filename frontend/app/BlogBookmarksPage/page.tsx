// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { BookmarkCheck } from "lucide-react";
// import BlogCard from "@/components/blog-card";
// import { Blog } from "@/types/Blog";

// export default function BlogBookmarksPage() {
//   const [blogBookmarks, setBlogBookmarks] = useState<Blog[]>([]);
//   const [blogError, setBlogError] = useState<string | null>(null);

//   const router = useRouter();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const userId = localStorage.getItem("userId");

//     if (!token || !userId) {
//       router.push("/login");
//       return;
//     }

//     const fetchBlogBookmarks = async () => {
//       try {
//         const res = await fetch(`http://localhost:5000/api/blog-bookmarks/${userId}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         if (!res.ok) throw new Error("Failed to fetch blog bookmarks");
//         const data = await res.json();
//         setBlogBookmarks(data);
//       } catch (err) {
//         setBlogError("Failed to load blog bookmarks");
//       }
//     };

//     fetchBlogBookmarks();
//   }, [router]);

//   const handleRemoveBlogBookmark = async (blogId: number) => {
//     try {
//       const token = localStorage.getItem("token");
//       const userId = localStorage.getItem("userId");
//       if (!token || !userId) {
//         router.push("/login");
//         return;
//       }

//       const res = await fetch("http://localhost:5000/api/blog-bookmarks", {
//         method: "DELETE",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ userId, blogId }),
//       });

//       if (!res.ok) throw new Error("Failed to remove blog bookmark");

//       const updated = blogBookmarks.filter((b) => b.blog_id !== blogId);
//       setBlogBookmarks(updated);
//       alert("Blog removed from bookmarks.");
//     } catch (err) {
//       console.error("Error removing blog bookmark:", err);
//       setBlogError("Error removing blog bookmark. Please try again.");
//     }
//   };

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-2xl font-bold mb-6">My Bookmarked Blogs</h1>

//       {blogError && <p className="text-red-500 mb-4">{blogError}</p>}

//       {blogBookmarks.length > 0 ? (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {blogBookmarks.map((blog) => (
//             <BlogCard
//               key={blog.blog_id}
//               blog={blog}
//               isBookmarked
//               onRemoveBookmark={() => handleRemoveBlogBookmark(blog.blog_id)}
//               onSelect={() => router.push(`/blog/${blog.blog_id}`)}
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
//           <h3 className="text-xl font-medium text-gray-700 mb-2">
//             No Bookmarked Blogs
//           </h3>
//           <p className="text-gray-500 mb-6">
//             You haven't bookmarked any blogs yet.
//           </p>
//           <Link href="/blog">
//             <Button className="bg-primary hover:bg-primary/90">
//               Explore Blogs
//             </Button>
//           </Link>
//         </div>
//       )}
//     </div>
//   );
// }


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

  const fetchBookmarks = async () => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/blog-bookmarks/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch blog bookmarks");
      const data = await res.json();
      setBlogBookmarks(data);
    } catch (err) {
      setError("Failed to load bookmarks.");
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
      const res = await fetch("http://localhost:5000/api/blog-bookmarks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId, blogId }),
      });
      if (!res.ok) throw new Error("Failed to bookmark");
      fetchBookmarks(); // refresh bookmarks
    } catch (err) {
      setError("Bookmark failed.");
    }
  };

  const handleUnbookmark = async (blogId: number) => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    if (!token || !userId) return;

    try {
      const res = await fetch("http://localhost:5000/api/blog-bookmarks", {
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
              blog={blog}
              isBookmarked={true}
              onRemoveBookmark={() => handleUnbookmark(blog.blog_id)}
              onSelect={() => router.push(`/blog/${blog.blog_id}`)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 border rounded-lg">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No Bookmarked Blogs
          </h3>
          <p className="text-gray-500 mb-4">You haven't bookmarked any blogs yet.</p>
          <Link href="/blog">
            <Button className="bg-primary hover:bg-primary/90">Explore Blogs</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
