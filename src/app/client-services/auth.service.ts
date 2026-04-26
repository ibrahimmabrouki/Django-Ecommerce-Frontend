import { apiClient } from '../core/api-client';
import { saveAccessToken, removeAccessToken } from '../core/auth-storage';
import { User } from '../models/user.models';
import {
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
} from '../models/auth.models';

export const authService = {
  // login
  async login(payload: LoginPayload): Promise<User> {
    try {
      const response = await apiClient.post<LoginResponse>('/users/login/', payload);
      const data = response.data;
      // save the access in the local storage
      saveAccessToken(data.access);
      return data.user;
    } catch (error) {
      throw error;
    }
  },

  // register
  async register(payload: RegisterPayload): Promise<User> {
    try {
      const formData = new FormData();
      if (payload.image) {
        formData.append('image', payload.image);
      }
      formData.append('name', payload.name);
      formData.append('email', payload.email);
      formData.append('password', payload.password);
      formData.append('confirmPassword', payload.confirmPassword);
      const response = await apiClient.post<RegisterResponse>('/users/register/', formData);
      const data = response.data;
      saveAccessToken(data.access);
      return data.user;
    } catch (error) {
      throw error;
    }
  },

  // logout
  async logout(): Promise<void> {
    try {
      await apiClient.post('/users/logout/');
    } catch {}
    removeAccessToken();
  },

  // get current user
  async getCurrentUser(): Promise<User> {
    const response = await apiClient.get<User>('/users/current/');
    return response.data;
  },
};
