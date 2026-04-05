import { UserReview } from './user-reviews'; 
export type Product = {
  id: string;
  name: string; 
  description: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  category: string;
  price: number;
  reviews?: UserReview[];
}