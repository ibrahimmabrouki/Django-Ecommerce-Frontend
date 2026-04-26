import { apiClient } from '../core/api-client';
import { User } from '../models/user.models';

export const profileService = {
  async updateProfile(payload: { name?: string; image?: File }): Promise<User> {
    try {
      const formData = new FormData();

      if (payload.name) {
        formData.append('name', payload.name);
      }

      if (payload.image) {
        formData.append('image', payload.image);
      }

      const response = await apiClient.patch<{
        message: string;
        user: User;
      }>('/users/me/update/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data.user;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  },
};
