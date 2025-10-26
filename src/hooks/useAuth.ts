import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  initializationComplete,
  clearError,
} from '../store/authSlice';
import { apiService } from '../services/api';

export const useAuth = () => {
  const dispatch = useDispatch();
  const authState = useSelector((state: RootState) => state.auth);

  const login = async (email: string, password: string) => {
    try {
      dispatch(loginStart());
      const response = await apiService.login(email, password);
      dispatch(loginSuccess(response));
      return { success: true };
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Login failed';
      dispatch(loginFailure(message));
      return { success: false, error: message };
    }
  };

  const register = async (email: string, password: string, displayName: string) => {
    try {
      dispatch(loginStart());
      const response = await apiService.register(email, password, displayName);
      dispatch(loginSuccess(response));
      return { success: true };
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Registration failed';
      dispatch(loginFailure(message));
      return { success: false, error: message };
    }
  };

  const googleLogin = async (token: string) => {
    try {
      dispatch(loginStart());
      const response = await apiService.googleAuth(token);
      dispatch(loginSuccess(response));
      return { success: true };
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Google login failed';
      dispatch(loginFailure(message));
      return { success: false, error: message };
    }
  };

  const appleLogin = async (token: string) => {
    try {
      dispatch(loginStart());
      const response = await apiService.appleAuth(token);
      dispatch(loginSuccess(response));
      return { success: true };
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Apple login failed';
      dispatch(loginFailure(message));
      return { success: false, error: message };
    }
  };

  const logoutUser = async () => {
    try {
      await apiService.logout();
    } catch (error) {
      // Ignore logout errors, still clear local state
    } finally {
      dispatch(logout());
    }
  };

  const initializeAuthState = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      dispatch(initializationComplete());
      return;
    }

    try {
      const user = await apiService.getProfile();
      dispatch(loginSuccess({ user, token }));
    } catch (error) {
      // If profile fetch fails, clear the invalid token
      localStorage.removeItem('token');
      dispatch(logout());
    }
  }, [dispatch]);

  const clearAuthError = () => {
    dispatch(clearError());
  };

  return {
    ...authState,
    login,
    register,
    googleLogin,
    appleLogin,
    logout: logoutUser,
    initializeAuthState,
    clearError: clearAuthError,
  };
};
