'use client';

import { ROUTE_PATHS } from '@/lib/constants';
import { ForgotPasswordRequest, LoginRequest, RegisterRequest, ResetPasswordRequest } from '@/lib/types/auth.types';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
 
 
export function useLogin() {
  const router = useRouter();

  return useMutation({
    mutationFn: async (credentials: LoginRequest) => {
      // TODO: Replace with actual API call
      console.log('Login attempt:', credentials);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock response
      const mockResponse = {
        access_token: 'mock-access-token-123',
        refresh_token: 'mock-refresh-token-456',
        user: {
          id: '1',
          email: credentials.email,
          firstName: 'John',
          lastName: 'Italume',
        },
      };

      // Store tokens in localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('access_token', mockResponse.access_token);
        localStorage.setItem('refresh_token', mockResponse.refresh_token);
        localStorage.setItem('user', JSON.stringify(mockResponse.user));
      }

      return mockResponse;
    },
    onSuccess: (data) => {
      console.log('Login successful:', data);
      // Redirect to dashboard
      router.push(ROUTE_PATHS.APP.DASHBOARD);
    },
    onError: (error) => {
      console.error('Login failed:', error);
      // TODO: Add toast notifications later
      alert('Login failed. Please try again.');
    },
  });
}

/**
 * Hook for user logout
 */
export function useLogout() {
  const router = useRouter();

  return useMutation({
    mutationFn: async () => {
      console.log('Logout attempt');

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Clear tokens
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
      }
    },
    onSuccess: () => {
      console.log('Logout successful');
      router.push(ROUTE_PATHS.AUTH.LOGIN);
    },
    onError: (error) => {
      console.error('Logout failed:', error);
    },
  });
}

/**
 * Get current user from localStorage
 */
export function getCurrentUser() {
  if (typeof window === 'undefined') return null;

  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated() {
  if (typeof window === 'undefined') return false;

  const token = localStorage.getItem('access_token');
  return !!token;
}

// Export placeholder functions for future implementation
export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: async (data: RegisterRequest) => {
      console.log('Register - TODO:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return data;
    },
    onSuccess: () => {
      router.push(ROUTE_PATHS.AUTH.LOGIN);
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: async (data: ForgotPasswordRequest) => {
      console.log('Forgot password - TODO:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return data;
    },
  });
}

export function useResetPassword() {
  const router = useRouter();

  return useMutation({
    mutationFn: async (data: ResetPasswordRequest) => {
      console.log('Reset password - TODO:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return data;
    },
    onSuccess: () => {
      router.push(ROUTE_PATHS.AUTH.LOGIN);
    },
  });
}
 