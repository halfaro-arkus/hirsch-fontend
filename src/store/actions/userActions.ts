import { createAsyncThunk } from '@reduxjs/toolkit';
import userService from '../../services/userService';
import { UsersListParams, User, UserRegistration } from '../../types/user';

export const fetchUsersList = createAsyncThunk(
  'users/fetchUsersList',
  async (params: UsersListParams, { rejectWithValue }) => {
    try {
      const response = await userService.getUsersList(params);
      return response;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Error desconocido');
    }
  }
);

export const registerUser = createAsyncThunk(
  'users/registerUser',
  async (userData: UserRegistration, { rejectWithValue }) => {
    try {
      const response = await userService.registerUser(userData);
      return response;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Error desconocido');
    }
  }
);

export const toggleUserFavorite = createAsyncThunk(
  'users/toggleUserFavorite',
  async (userId: number, { rejectWithValue }) => {
    try {
      await userService.toggleFavorite(userId);
      // Obtener el usuario actualizado después del toggle
      const updatedUser = await userService.getUserDetails(userId);
      return updatedUser;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Error desconocido');
    }
  }
);

export const fetchUserDetails = createAsyncThunk(
  'users/fetchUserDetails',
  async (userId: number, { rejectWithValue }) => {
    try {
      const user = await userService.getUserDetails(userId);
      return user;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Error desconocido');
    }
  }
);
