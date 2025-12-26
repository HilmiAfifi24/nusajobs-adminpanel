'use client';

/**
 * Presentation: Auth Context
 * Provides authentication state management across the application
 */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/src/core/domain/entities/User';
import { container } from '@/src/infrastructure/di/container';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const loadUser = async () => {
      try {
        const currentUser = await container.authRepository.getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        // User not logged in
        setUser(null);
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (email: string, password: string) => {
    const result = await container.loginUseCase.execute({ email, password });
    setUser(result.user);
  };

  const logout = async () => {
    await container.logoutUseCase.execute();
    setUser(null);
  };

  const refreshUser = async () => {
    const currentUser = await container.authRepository.getCurrentUser();
    setUser(currentUser);
  };

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
