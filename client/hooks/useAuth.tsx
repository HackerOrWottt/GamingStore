import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, LoginRequest, RegisterRequest, AuthResponse } from '@shared/api';

interface AuthContextType {
  user: User | null;
  login: (credentials: LoginRequest) => Promise<{ success: boolean; error?: string }>;
  register: (userData: RegisterRequest) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const isAuthenticated = !!user;

  const getStoredToken = () => localStorage.getItem('auth_token');
  const setStoredToken = (token: string) => localStorage.setItem('auth_token', token);
  const removeStoredToken = () => localStorage.removeItem('auth_token');

  const fetchCurrentUser = async () => {
    const token = getStoredToken();
    if (!token) {
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData.user);
      } else {
        // Token is invalid, remove it
        removeStoredToken();
      }
    } catch (error) {
      console.error('Error fetching current user:', error);
      removeStoredToken();
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials: LoginRequest): Promise<{ success: boolean; error?: string }> => {
    // Prevent multiple simultaneous login attempts
    if (isLoggingIn) {
      return { success: false, error: 'Login already in progress' };
    }

    setIsLoggingIn(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(credentials)
      });

      // Check if we got a proper response
      if (!response) {
        throw new Error('No response received from server');
      }

      // Parse response body
      let responseData;
      try {
        responseData = await response.json();
      } catch (jsonError) {
        console.error('Failed to parse response JSON:', jsonError);
        throw new Error('Invalid response from server');
      }

      if (response.ok) {
        const authData: AuthResponse = responseData;
        setUser(authData.user);
        setStoredToken(authData.token);
        return { success: true };
      } else {
        console.error('Login failed:', responseData.error);
        return { success: false, error: responseData.error || 'Login failed' };
      }
    } catch (error) {
      console.error('Login error:', error);

      // Handle specific error types
      if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        return { success: false, error: 'Network connection error. Please check your connection and try again.' };
      }

      if (error instanceof TypeError && error.message.includes('body stream already read')) {
        return { success: false, error: 'Request error. Please try again.' };
      }

      return { success: false, error: 'Login failed. Please try again.' };
    } finally {
      setIsLoggingIn(false);
    }
  };

  const register = async (userData: RegisterRequest): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      });

      // Read the response once to avoid "body stream already read" error
      const responseData = await response.json();

      if (response.ok) {
        // Don't auto-login user after registration - they need to sign in manually
        return { success: true };
      } else {
        console.error('Registration failed:', responseData.error);
        return { success: false, error: responseData.error || 'Registration failed' };
      }
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const logout = async (): Promise<void> => {
    try {
      const token = getStoredToken();
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      removeStoredToken();
      // Cart will be cleared automatically by CartAuthSync component
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isLoading,
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
