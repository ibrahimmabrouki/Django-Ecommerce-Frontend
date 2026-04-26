import { apiClient } from '../core/api-client';
import { mapApiProduct } from './mappers/product.mapper';

export class CartService {
  static async getCartItems() {
    try {
      const response = await apiClient.get('/cart/');

      const mappedItems = response.data.items.map((item: any) => ({
        product: mapApiProduct(item.product),
        quantity: item.quantity,
        priceAtTime: item.price_at_time ?? item.product.price,
      }));

      return {
        ...response.data,
        items: mappedItems,
      };
    } catch (error) {
      console.error('Failed to fetch cart items:', error);
      throw error;
    }
  }

  static async addToCart(productId: number, quantity: number) {
    try {
      const response = await apiClient.post('/cart/add/', {
        productId,
        quantity,
      });
      return response.data;
    } catch (error) {
      console.error('Failed to add item to cart:', error);
      throw error;
    }
  }

  static async updateCartItem(productId: number, quantity: number) {
    try {
      const response = await apiClient.patch(`/cart/product/${productId}/`, { quantity });
      return response.data;
    } catch (error) {
      console.error('Failed to update cart item:', error);
      throw error;
    }
  }

  static async removeFromCart(productId: number) {
    try {
      const response = await apiClient.delete(`/cart/product/${productId}/delete/`);
      return response.data;
    } catch (error) {
      console.error('Failed to remove item from cart:', error);
      throw error;
    }
  }

  static async moveToWishlist(productId: number) {
    try {
      const response = await apiClient.patch(`/cart/product/${productId}/move-to-wishlist/`);
      return response.data;
    } catch (error) {
      console.error('Failed to move item to wishlist:', error);
      throw error;
    }
  }
}
