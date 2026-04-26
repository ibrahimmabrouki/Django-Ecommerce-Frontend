import { apiClient } from '../core/api-client';
import { AddReviewParams, ApiReview, UserReview } from '../models/user-reviews';

export const reviewService = {
  async submitReview(params: AddReviewParams, productId: number): Promise<UserReview> {
    try {
      const response = await apiClient.post<ApiReview>(`/products/${productId}/reviews/`, {
        title: params.title,
        comment: params.comment,
        rating: params.rating,
      });

      const data = response.data;

      // map ApiReview to UserReview
      const mappedReview: UserReview = {
        id: data.id,
        productId: data.productId,
        userName: data.userName,
        userImageUrl: data.userImageUrl,
        rating: data.rating,
        title: data.title,
        comment: data.comment,
        reviewDate: new Date(data.reviewDate),
      };

      return mappedReview;
    } catch (error) {
      console.error('Error submitting review:', error);
      throw error;
    }
  },
};
