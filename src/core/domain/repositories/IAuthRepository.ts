/**
 * Domain: Auth Repository Interface
 * Defines contract for authentication operations
 */
import { User } from '../entities/User';

export interface LoginDTO {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface IAuthRepository {
  login(data: LoginDTO): Promise<AuthResponse>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<User | null>;
  forgotPassword(email: string): Promise<{ message: string }>;
  resetPassword(token: string, newPassword: string): Promise<{ message: string }>;
}
