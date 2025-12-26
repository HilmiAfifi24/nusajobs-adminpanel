/**
 * Infrastructure: Auth Repository Implementation
 * Implements IAuthRepository using HTTP API calls
 */
import { IAuthRepository, LoginDTO, AuthResponse } from '@/src/core/domain/repositories/IAuthRepository';
import { User } from '@/src/core/domain/entities/User';
import { axiosClient } from '../http/axiosClient';

interface ApiResponse {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    user: User;
  };
}

export class AuthRepository implements IAuthRepository {
  async login(data: LoginDTO): Promise<AuthResponse> {
    try {
      const response = await axiosClient.post<ApiResponse>('/auth/login', data);
      
      // Backend returns: { success: true, message: "...", data: { accessToken, user } }
      const responseData = response.data.data || response.data;
      const { accessToken, user } = responseData;

      if (!accessToken || !user) {
        throw new Error('Invalid response format from server');
      }

      // Validate role - only admin and recruiter allowed
      if (user.role !== 'admin' && user.role !== 'recruiter') {
        throw new Error('Access denied. Admin or Recruiter role required.');
      }

      // Store token and user in localStorage
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('user', JSON.stringify(user));

      return { accessToken, user };
    } catch (error: any) {
      // Extract error message
      let errorMessage = 'Login failed';
      
      if (error.response?.data) {
        errorMessage = error.response.data.message || 
                      error.response.data.errors?.[0]?.msg ||
                      error.response.data.errors?.[0]?.message ||
                      'Login failed';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      throw new Error(errorMessage);
    }
  }

  async logout(): Promise<void> {
    try {
      await axiosClient.post('/auth/logout');
    } catch (err) {
      // Ignore server errors during logout
      console.error(err);
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
    }
  }

  async getCurrentUser(): Promise<User | null> {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;

    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }

  async forgotPassword(email: string): Promise<{ message: string }> {
    try {
      const response = await axiosClient.post<{ message: string }>('/auth/forgot-password', { email });
      return { message: response.data.message };
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 'Failed to send reset email'
      );
    }
  }

  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    try {
      const response = await axiosClient.post<{ message: string }>('/auth/reset-password', { 
        token, 
        newPassword 
      });
      return { message: response.data.message };
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || 
        error.response?.data?.errors?.[0]?.msg ||
        'Failed to reset password'
      );
    }
  }
}
