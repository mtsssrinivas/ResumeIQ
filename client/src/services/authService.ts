import { API } from './api.js';
import { AuthResponse, User } from '../types/index.js';

export const authService = {
  async register(name: string, email: string, password: string, confirmPassword?: string): Promise<AuthResponse> {
    const { data } = await API.post<AuthResponse>('/auth/register', {
      name,
      email,
      password,
      confirmPassword,
    });
    return data;
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const { data } = await API.post<AuthResponse>('/auth/login', {
      email,
      password,
    });
    return data;
  },

  async getMe(): Promise<{ success: boolean; user: User }> {
    const { data } = await API.get<{ success: boolean; user: User }>('/auth/me');
    return data;
  },
};
