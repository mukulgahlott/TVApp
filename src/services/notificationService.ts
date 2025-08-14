import api from './api';

export interface Notification {
  id: number;
  message: string;
  read: boolean;
  user_id: number;
  created_at?: string;
  updated_at?: string;
}

export interface CreateNotificationRequest {
  message: string;
}

export interface UpdateNotificationRequest {
  message?: string;
  read?: boolean;
}

export interface ApiResponse {
  message: string;
}

class NotificationService {
  // Get all notifications for the user
  async getAllNotifications(): Promise<Notification[]> {
    try {
      const response = await api.get('/notifications');
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch notifications');
    }
  }

  // Get notification by ID
  async getNotificationById(id: number): Promise<Notification> {
    try {
      const response = await api.get(`/notifications/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Notification not found');
    }
  }

  // Create new notification
  async createNotification(data: CreateNotificationRequest): Promise<ApiResponse> {
    try {
      const response = await api.post('/notifications', data);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to create notification');
    }
  }

  // Update notification
  async updateNotification(id: number, data: UpdateNotificationRequest): Promise<ApiResponse> {
    try {
      const response = await api.put(`/notifications/${id}`, data);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to update notification');
    }
  }

  // Mark notification as read
  async markAsRead(id: number): Promise<ApiResponse> {
    try {
      const response = await api.put(`/notifications/${id}`, { read: true });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to mark notification as read');
    }
  }

  // Delete notification
  async deleteNotification(id: number): Promise<ApiResponse> {
    try {
      const response = await api.delete(`/notifications/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to delete notification');
    }
  }
}

export default new NotificationService();

