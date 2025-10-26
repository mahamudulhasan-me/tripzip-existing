import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { useAuth } from '../useAuth';
import authReducer from '../../store/authSlice';

// Mock the API service
jest.mock('../../services/api', () => ({
  __esModule: true,
  default: {
    login: jest.fn(),
    register: jest.fn(),
    getProfile: jest.fn(),
    refreshToken: jest.fn(),
  },
}));

import apiService from '../../services/api';
const mockedApiService = apiService as jest.Mocked<typeof apiService>;

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock console methods
const consoleMock = {
  log: jest.fn(),
  error: jest.fn(),
};
Object.defineProperty(console, 'log', { value: consoleMock.log });
Object.defineProperty(console, 'error', { value: consoleMock.error });

const createTestStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
    },
  });
};

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <Provider store={createTestStore()}>{children}</Provider>
);

describe('useAuth Hook - Authentication State Management', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorageMock.getItem.mockReturnValue(null);
  });

  describe('Token Persistence', () => {
    it('should handle valid token from localStorage on initialization', async () => {
      const validToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjk5OTk5OTk5OTl9.Lp-38RKzJl8h6SW5ZUlCjbRzcGOhHVk7PCGV8OzUFfE';
      const mockUser = { id: '1', email: 'test@example.com', displayName: 'Test User', credits: 100, createdAt: '2023-01-01' };

      localStorageMock.getItem.mockReturnValue(validToken);
      mockedApiService.getProfile.mockResolvedValue(mockUser);

      const { result } = renderHook(() => useAuth(), { wrapper });

      await act(async () => {
        await result.current.initializeAuthState();
      });

      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.user).toEqual(mockUser);
      expect(result.current.token).toBe(validToken);
    });

    it('should remove invalid token format from localStorage', async () => {
      const invalidToken = 'invalid.token'; // Only 2 segments
      localStorageMock.getItem.mockReturnValue(invalidToken);

      const { result } = renderHook(() => useAuth(), { wrapper });

      await act(async () => {
        await result.current.initializeAuthState();
      });

      expect(localStorageMock.removeItem).toHaveBeenCalledWith('token');
      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.token).toBe(null);
    });
  });

  describe('Authentication State After Login', () => {
    it('should set authentication state correctly after successful login', async () => {
      const mockUser = { id: '1', email: 'test@example.com', displayName: 'Test User', credits: 100, createdAt: '2023-01-01' };
      const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjk5OTk5OTk5OTl9.Lp-38RKzJl8h6SW5ZUlCjbRzcGOhHVk7PCGV8OzUFfE';

      mockedApiService.login.mockResolvedValue({ user: mockUser, token: mockToken });

      const { result } = renderHook(() => useAuth(), { wrapper });

      await act(async () => {
        await result.current.login('test@example.com', 'password');
      });

      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.user).toEqual(mockUser);
      expect(result.current.token).toBe(mockToken);
      expect(result.current.error).toBe(null);
      expect(localStorageMock.setItem).toHaveBeenCalledWith('token', mockToken);
    });

    it('should handle login failure correctly', async () => {
      const errorMessage = 'Invalid credentials';
      mockedApiService.login.mockRejectedValue({
        response: { data: { detail: errorMessage } }
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      await act(async () => {
        await result.current.login('test@example.com', 'wrongpassword');
      });

      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBe(null);
      expect(result.current.token).toBe(null);
      expect(result.current.error).toBe(errorMessage);
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('token');
    });
  });

  describe('Token Validation', () => {
    it('should validate JWT token format correctly', async () => {
      const validToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjk5OTk5OTk5OTl9.Lp-38RKzJl8h6SW5ZUlCjbRzcGOhHVk7PCGV8OzUFfE';
      const mockUser = { id: '1', email: 'test@example.com', displayName: 'Test User', credits: 100, createdAt: '2023-01-01' };

      localStorageMock.getItem.mockReturnValue(validToken);
      mockedApiService.getProfile.mockResolvedValue(mockUser);

      const { result } = renderHook(() => useAuth(), { wrapper });

      await act(async () => {
        await result.current.initializeAuthState();
      });

      expect(mockedApiService.getProfile).toHaveBeenCalled();
      expect(result.current.isAuthenticated).toBe(true);
    });

    it('should handle malformed JWT tokens', async () => {
      const malformedTokens = [
        'invalid',
        'invalid.token',
        'invalid.token.signature.extra',
        '',
      ];

      for (const token of malformedTokens) {
        localStorageMock.getItem.mockReturnValue(token);

        const { result } = renderHook(() => useAuth(), { wrapper });

        await act(async () => {
          await result.current.initializeAuthState();
        });

        if (token) {
          expect(localStorageMock.removeItem).toHaveBeenCalledWith('token');
        }
        expect(result.current.isAuthenticated).toBe(false);
        expect(result.current.token).toBe(null);

        jest.clearAllMocks();
      }
    });
  });
});