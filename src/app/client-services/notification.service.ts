import { apiClient } from '../core/api-client';
import { Notification } from '../models/notification';

export type PaginatedNotifications = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Notification[];
};

export const notificationService = {
  async getNotifications(page: number = 1): Promise<PaginatedNotifications> {
    try {
      const response = await apiClient.get(`/marketing/notifications/`, {
        params: { page },
      });

      const data = response.data;

      return {
        count: data.count,
        next: data.next,
        previous: data.previous,
        results: data.results.map((n: any) => ({
          id: n.id,
          type: n.type,
          title: n.title,
          message: n.message,
          isRead: n.isRead,
          createdAt: new Date(n.created_at),
          updatedAt: new Date(n.updated_at),
        })),
      };
    } catch (error) {
      console.error(`Error fetching notifications for page ${page}:`, error);
      throw error;
    }
  },

  async markAsRead(id: number): Promise<void> {
    try {
      await apiClient.post(`/marketing/notifications/${id}/mark-as-read/`);
    } catch (error) {
      console.error(`Error marking notification ${id} as read:`, error);
      throw error;
    }
  },

  async markAllAsRead(): Promise<void> {
    try {
      await apiClient.post(`/marketing/notifications/mark-all-as-read/`);
    } catch (error) {
      console.error(`Error marking all notifications as read:`, error);
      throw error;
    }
  },

  async countUnreadNotifications(): Promise<number> {
    try {
      const response = await apiClient.get(`/marketing/notifications/count-unread/`);
      return response.data.count;
    } catch (error) {
      console.error(`Error counting unread notifications:`, error);
      throw error;
    }
  },
};
