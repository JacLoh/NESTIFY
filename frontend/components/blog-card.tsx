"use client";

import { useState, useEffect } from "react";
import { Blog } from "@/types/Blog";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {Trash2, Bookmark, BookmarkCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";


interface BlogCardProps {
  blog: Blog;
  isBookmarked?: boolean;
  onBookmark?: (blogId: number) => void;
  onRemoveBookmark?: (blogId: number) => void;
  showBookmarkButton?: boolean;
  showDeleteButton?: boolean;
  onDeleteBookmark?: (blogId: number) => void;
}

export default function BlogCard({
  blog,
  isBookmarked = false,
  onBookmark,
  onRemoveBookmark,
  showBookmarkButton = true,
  showDeleteButton = false,
  onDeleteBookmark,
}: BlogCardProps) {
  const [bookmarked, setBookmarked] = useState(isBookmarked);

  useEffect(() => {
    setBookmarked(isBookmarked);
  }, [isBookmarked]);

  const handleBookmarkToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (bookmarked) {
      onRemoveBookmark?.(blog.id);
    } else {
      onBookmark?.(blog.id);
    }

    setBookmarked(!bookmarked);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDeleteBookmark?.(blog.id);
  };

  return (
    <Link href={`/blog/${blog.id}`} className="block h-full">
      <Card className="overflow-hidden h-full flex flex-col transition-shadow hover:shadow-md">
        <div className="relative h-48">
          <Image
            src={blog.image_url || "/placeholder.jpg"}
            alt={blog.title}
            fill
            className="object-cover"
          />

          {/* Bookmark or delete icon */}
          {showBookmarkButton && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 bg-white/80 hover:bg-white/90 rounded-full"
              onClick={handleBookmarkToggle}
            >
              {bookmarked ? (
                <BookmarkCheck className="h-5 w-5 text-blue-600" />
              ) : (
                <Bookmark className="h-5 w-5" />
              )}
            </Button>
          )}

          {showDeleteButton && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 bg-white/80 hover:bg-white/90 rounded-full"
              onClick={handleDeleteClick}
            >
              <Trash2 className="h-5 w-5 text-red-500" />
            </Button>
          )}
        </div>

        <CardHeader className="p-4 pb-2">
          <div>
            <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
              {blog.type}
            </span>
            <h3 className="text-lg font-semibold mt-2">{blog.title}</h3>
          </div>
        </CardHeader>

        <CardContent className="p-4 pt-0 flex-grow">
          <p className="text-sm text-gray-600 line-clamp-3">
            {blog.description}
          </p>
        </CardContent>

        <CardFooter className="p-4 pt-0 text-xs text-gray-500 flex justify-between">
          <span>{new Date(blog.created_at).toLocaleDateString()}</span>
        </CardFooter>
      </Card>
    </Link>
  );
}