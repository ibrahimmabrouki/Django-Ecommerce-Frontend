import { apiClient } from '../core/api-client';

export const paymentService = {
  async createCheckoutSession(returnUrl: string): Promise<string> {
    try {
      console.log('Sending return_url:', returnUrl);
      const response = await apiClient.post('/payments/checkout/', { return_url: returnUrl });
      return response.data.checkout_url;
    } catch (error) {
      throw error;
    }
  },
};
