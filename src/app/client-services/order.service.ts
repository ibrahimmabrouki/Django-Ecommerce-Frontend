import { apiClient } from '../core/api-client';

export const orderService = {
  async cancelOrder(orderId: number) {
    try {
      const response = await apiClient.patch(`/orders/${orderId}/cancel/`);
      return response.data;
    } catch (error) {
      console.error('Failed to cancel order:', error);
      throw error;
    }
  },
};
