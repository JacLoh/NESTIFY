// "use client";

// import { useState } from "react";
// import { Blog } from "@/types/Blog";
// import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Bookmark, BookmarkCheck } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// interface BlogCardProps {
//   blog: Blog;
//   isBookmarked?: boolean;
//   onBookmark?: (blogId: number) => void;
//   onRemoveBookmark?: (blogId: number) => void;
//   showBookmarkButton?: boolean;
//   onSelect: (b: any) => void;
// }

// export default function BlogCard({
//   blog,
//   isBookmarked = false,
//   onBookmark,
//   onRemoveBookmark,
//   showBookmarkButton = true,
// }: BlogCardProps) {
//   const [bookmarked, setBookmarked] = useState(isBookmarked);

//   const handleBookmarkToggle = (e: React.MouseEvent) => {
//     e.preventDefault();
//     e.stopPropagation();

//     if (bookmarked) {
//       onRemoveBookmark && onRemoveBookmark(blog.id);
//     } else {
//       onBookmark && onBookmark(blog.id);
//     }
//     setBookmarked(!bookmarked);
//   };

//   return (
//     <Link href={`/blog/${blog.id}`} className="block h-full">
//       <Card className="overflow-hidden h-full flex flex-col transition-shadow hover:shadow-md">
//         <div className="relative h-48">
//           <Image
//             src={blog.image_url || "/placeholder.jpg"}
//             alt={blog.title}
//             fill
//             className="object-cover"
//           />
//           {showBookmarkButton && (
//             <Button
//               variant="ghost"
//               size="icon"
//               className="absolute top-2 right-2 bg-white/80 hover:bg-white/90 rounded-full"
//               onClick={handleBookmarkToggle}
//             >
//               {bookmarked ? (
//                 <BookmarkCheck className="h-5 w-5 text-blue-600" />
//               ) : (
//                 <Bookmark className="h-5 w-5" />
//               )}
//             </Button>
//           )}
//         </div>
//         <CardHeader className="p-4 pb-2">
//           <div className="flex justify-between items-start">
//             <div>
//               <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
//                 {blog.type}
//               </span>
//               <h3 className="text-lg font-semibold mt-2">{blog.title}</h3>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent className="p-4 pt-0 flex-grow">
//           <p className="text-sm text-gray-600 line-clamp-3">{blog.description}</p>
//         </CardContent>
//         <CardFooter className="p-4 pt-0 text-xs text-gray-500 flex justify-between">
//           {/* <span>By {blog.author_name || "Anonymous"}</span> */}
//           <span>{new Date(blog.created_at).toLocaleDateString()}</span>
//         </CardFooter>
//       </Card>
//     </Link>
//   );
// }

"use client";

import { useState } from "react";
import { Blog } from "@/types/Blog";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bookmark, BookmarkCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// interface BlogCardProps {
//   blog: Blog;
//   isBookmarked?: boolean;
//   onBookmark?: (blogId: number) => void;
//   onRemoveBookmark?: (blogId: number) => void;
//   showBookmarkButton?: boolean;
//   onSelect?: () => void;
// }

// export default function BlogCard({
//   blog,
//   isBookmarked = false,
//   onBookmark,
//   onRemoveBookmark,
//   showBookmarkButton = true,
// }: BlogCardProps) {
//   const [bookmarked, setBookmarked] = useState(isBookmarked);

//   const handleBookmarkToggle = (e: React.MouseEvent) => {
//     e.preventDefault();
//     e.stopPropagation();

//     if (bookmarked) {
//       onRemoveBookmark?.(blog.id);
//     } else {
//       onBookmark?.(blog.id);
//     }
//     setBookmarked(!bookmarked);
//   };

//   return (
//     <Link href={`/blog/${blog.id}`} className="block h-full">
//       <Card className="overflow-hidden h-full flex flex-col transition-shadow hover:shadow-md">
//         <div className="relative h-48">
//           <Image
//             src={blog.image_url || "/placeholder.jpg"}
//             alt={blog.title}
//             fill
//             className="object-cover"
//           />
//           {showBookmarkButton && (
//             <Button
//               variant="ghost"
//               size="icon"
//               className="absolute top-2 right-2 bg-white/80 hover:bg-white/90 rounded-full"
//               onClick={handleBookmarkToggle}
//             >
//               {bookmarked ? (
//                 <BookmarkCheck className="h-5 w-5 text-blue-600" />
//               ) : (
//                 <Bookmark className="h-5 w-5" />
//               )}
//             </Button>
//           )}
//         </div>
//         <CardHeader className="p-4 pb-2">
//           <div className="flex justify-between items-start">
//             <div>
//               <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
//                 {blog.type}
//               </span>
//               <h3 className="text-lg font-semibold mt-2">{blog.title}</h3>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent className="p-4 pt-0 flex-grow">
//           <p className="text-sm text-gray-600 line-clamp-3">{blog.description}</p>
//         </CardContent>
//         <CardFooter className="p-4 pt-0 text-xs text-gray-500 flex justify-between">
//           <span>{new Date(blog.created_at).toLocaleDateString()}</span>
//         </CardFooter>
//       </Card>
//     </Link>
//   );
// }

interface BlogCardProps {
  blog: Blog;
  isBookmarked: boolean;
  onBookmark?: () => void;
  onRemoveBookmark?: () => void;
  onSelect?: () => void;
}

export default function BlogCard({
  blog,
  isBookmarked,
  onBookmark,
  onRemoveBookmark,
  onSelect,
}: BlogCardProps) {
  return (
    <div className="relative border rounded-lg p-4 shadow-sm bg-white">
      <h3 className="text-lg font-bold mb-1">{blog.title}</h3>
      <p className="text-sm text-gray-600 mb-2">{blog.summary}</p>
      <button onClick={onSelect} className="text-blue-500 text-sm mb-2">
        Read More
      </button>
      {isBookmarked ? (
        <Button
          variant="ghost"
          size="sm"
          onClick={onRemoveBookmark}
          className="text-red-500 hover:text-red-700"
        >
          Remove Bookmark
        </Button>
      ) : (
        <Button
          variant="ghost"
          size="sm"
          onClick={onBookmark}
          className="text-blue-500 hover:text-blue-700"
        >
          Bookmark
        </Button>
      )}
    </div>
  );
}