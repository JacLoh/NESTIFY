import { ReactNode } from "react";

export interface Blog {
  summary: ReactNode;
  content: ReactNode;
  blog_id: number;
  id: number;
  title: string;
  type: string;
  description: string;
  image_url: string;
  user_id: number;
  created_at: string;
  onSelect: (b: any) => void;
  onBookmark?: (blogId: number) => void;
  onRemoveBookmark?: (blogId: number) => void;
}
