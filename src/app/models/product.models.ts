import { UserReview, ApiReview } from './user-reviews';
export type Product = {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  category: string;
  price: number;
  reviews: UserReview[];
};

export interface ApiProduct {
  id: number;
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  category: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  reviews: ApiReview[];
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
