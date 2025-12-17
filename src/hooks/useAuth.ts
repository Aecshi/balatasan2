import { useState, useCallback, useEffect } from 'react';
import { authService } from '@/lib/authService';

export interface AuthUser {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  email_verified?: boolean;
}

export interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  signup: (email: string, password: string, firstName: string, lastName: string, phone: string) => Promise<{ success: boolean; error?: string }>;
  clearError: () => void;
}

export const useAuth = (): AuthContextType => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check if user is already logged in
  useEffect(() => {
    const checkAuth = async () => {
      setIsLoading(true);
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser || null);
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      setIsLoading(true);
      setError(null);

      const result = await authService.login(email, password);

      if (result.success) {
        setUser(result.user || null);
        return { success: true };
      } else {
        setError(result.error || 'Login failed');
        return { success: false, error: result.error };
      }
    },
    []
  );

  const logout = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const result = await authService.logout();

    if (result.success) {
      setUser(null);
    } else {
      setError(result.error || 'Logout failed');
    }

    setIsLoading(false);
  }, []);

  const signup = useCallback(
    async (email: string, password: string, firstName: string, lastName: string, phone: string) => {
      setIsLoading(true);
      setError(null);

      const result = await authService.signup(email, password, firstName, lastName, phone);

      if (result.success) {
        setUser(result.user || null);
        return { success: true };
      } else {
        setError(result.error || 'Signup failed');
        return { success: false, error: result.error };
      }
    },
    []
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    error,
    login,
    logout,
    signup,
    clearError,
  };
};
