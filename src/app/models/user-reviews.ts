import { User } from './user.models';

export type UserReview = {
  id: number;
  productId: number;
  userName: string;
  userImageUrl: string;
  rating: number;
  title: string;
  comment: string;
  reviewDate: Date;
};

export interface ApiReview {
  id: number;
  productId: number;
  userName: string;
  userImageUrl: string;
  reviewDate: string;
  rating: number;
  title: string;
  comment: string;
}

export type AddReviewParams = Pick<UserReview, 'title' | 'comment' | 'rating'>;
