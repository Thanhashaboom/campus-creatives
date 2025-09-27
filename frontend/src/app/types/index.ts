export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
}

export interface Profile {
  id: number;
  user: User;
  bio: string;
  avatar: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  image: string;
  category: string;
  author: User;
  created_at: string;
  comments_count: number;
  likes_count: number;
  is_liked: boolean;
}

export interface AuthResponse {
  user: User;
  access: string;
  refresh: string;
}