import { createAsyncThunk } from '@reduxjs/toolkit';
import authService from '../../services/authService';
import { LoginCredentials } from '../../types/auth';

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const response = await authService.login(credentials);
      // Guardar token en localStorage
      localStorage.setItem('token', response.token);
      return response;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Error desconocido');
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
      // Limpiar token del localStorage
      localStorage.removeItem('token');
      return null;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Error desconocido');
    }
  }
);

export const clearError = () => ({
  type: 'auth/clearError' as const
});
