import { apiClient } from '../core/api-client';
import { Address } from '../models/address.models';

export const addressService = {
  async getAddresses() {
    try {
      const response = await apiClient.get('/addresses/');
      return (response.data as Address[]) || [];
    } catch (error) {
      console.error('Failed to fetch addresses:', error);
      throw error;
    }
  },

  async addAddress(address: Omit<Address, 'id'>) {
    try {
      const response = await apiClient.post('/addresses/', address);
      return response.data as Address;
    } catch (error) {
      console.error('Failed to add address:', error);
      throw error;
    }
  },

  async deleteAddress(id: number) {
    try {
      await apiClient.delete(`/addresses/${id}/delete/`);
    } catch (error) {
      console.error('Failed to delete address:', error);
      throw error;
    }
  },

  async setDefaultAddress(id: number) {
    try {
      const response = await apiClient.patch(`/addresses/${id}/set-default/`, {});
      return response.data as Address;
    } catch (error) {
      console.error('Failed to set default address:', error);
      throw error;
    }
  },
};
