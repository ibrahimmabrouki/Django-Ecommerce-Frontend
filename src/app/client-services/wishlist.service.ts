import { apiClient } from '../core/api-client';
import { mapApiProduct } from './mappers/product.mapper';

export class WishlistService {
  // get all items from the wishlist of the user
  static async getWishlist() {
    try {
      const response = await apiClient.get('/wishlist/');

      const mappedItems = response.data.items.map(mapApiProduct);

      return {
        ...response.data,
        items: mappedItems,
      };
    } catch (error) {
      console.error('Failed to fetch wishlist:', error);
      throw error;
    }
  }

  //   add an item to the wishlist of the user
  static async addToWishlist(productId: number) {
    try {
      const response = await apiClient.post('/wishlist/add/', { productId });

      return response.data;
    } catch (error) {
      console.error('Failed to add item to wishlist:', error);
      throw error;
    }
  }

  //   rmove an item from the wishlist of the user
  static async removeFromWishlist(productId: number) {
    try {
      const response = await apiClient.delete('/wishlist/remove/', { data: { productId } });
      return response.data;
    } catch (error) {
      console.error('Failed to remove item from wishlist:', error);
      throw error;
    }
  }

  //   clear the wishlist of the user
  static async clearWishlist() {
    try {
      const response = await apiClient.delete('/wishlist/clear/');
      return response.data;
    } catch (error) {
      console.error('Failed to clear wishlist:', error);
      throw error;
    }
  }

  static async moveWishlistToCart() {
    try {
      const response = await apiClient.post('/wishlist/move-to-cart/');
      return response.data;
    } catch (error) {
      console.error('Failed to move wishlist items to cart:', error);
      throw error;
    }
  }
}
