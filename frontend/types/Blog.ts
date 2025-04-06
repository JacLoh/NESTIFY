export interface Blog {
  id: number;
  title: string;
  type: string;
  description: string;
  image_url: string;
  user_id: number;
  created_at: string;
  author_name?: string;
}
