import { apiClient } from '../core/api-client';
import { Preference } from '../models/preference.models';

export const preferenceService = {
  async getPreferences() {
    try {
      const response = await apiClient.get('/marketing/preferences/');
      return (response.data as Preference[]) || [];
    } catch (error) {
      console.error('Failed to fetch preferences:', error);
      throw error;
    }
  },

  async addPreference(categoryIds: number[]) {
    try {
      const response = await apiClient.post('/marketing/preferences/', { categoryIds });
      return response.data as Preference[];
    } catch (error) {
      console.error('Failed to add preference:', error);
      throw error;
    }
  },

  async deletePreferences(categoryId: number) {
    try {
      await apiClient.delete(`/marketing/preferences/${categoryId}/delete/`);
    } catch (error) {
      console.error('Failed to delete preference:', error);
      throw error;
    }
  },
};
