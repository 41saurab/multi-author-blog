export type Role = "user" | "admin";

export interface User {
  _id: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  desc: string | null;
  postCount: number;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  _id: string;
  name: string;
  slug: string;
  postCount: number;
}

export type PostStatus = "draft" | "published" | "archived";

export interface Post {
  _id: string;
  title: string;
  slug: string;
  desc: string | null;
  content: string;
  category: Category | string;
  author: User | string;
  status: PostStatus;
  coverImage: string | null;
  images: string[];
  publishedAt: string | null;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  post: string;
  author: User;
  content: string;
  parentComment: string | null;
  likeCount: number;
  status: string;
  isEdited: boolean;
  createdAt: string;
  updatedAt: string;
  replies?: Comment[];
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiListResponse<T> {
  status: string;
  message: string;
  data: T[];
  options?: { pagination?: Pagination; page?: number; limit?: number; totalCount?: number; totalPages?: number };
}

export interface ApiItemResponse<T> {
  status: string;
  message: string;
  data: T;
  options?: unknown;
}
