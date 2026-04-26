import { apiClient } from '../core/api-client';
import { Product, ApiProduct, PaginatedResponse } from '../models/product.models';
import { mapApiProduct } from './mappers/product.mapper'; // adjust path if needed

export const productService = {
  async getProducts(page: number = 1): Promise<PaginatedResponse<Product>> {
    try {
      const response = await apiClient.get<PaginatedResponse<ApiProduct>>('/products/', {
        params: {
          page: page,
        },
      });

      // Use your mapper here
      const mappedResults = response.data.results.map(mapApiProduct);

      return {
        ...response.data,
        results: mappedResults,
      };
    } catch (error) {
      console.error(`Error fetching products for page ${page}:`, error);
      throw error;
    }
  },
};
