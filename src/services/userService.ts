import axios from 'axios';
import { UsersListResponse, UsersListParams, User, UserRegistration, UserRegistrationResponse } from '../types/user';
import { config } from '../config/config';

const userService = {
  async getUsersList(params: UsersListParams): Promise<UsersListResponse> {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${config.API_BASE_URL}/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          page: params.page || 1,
          itemsPerPage: params.itemsPerPage || 25,
          search: params.search || '',
        },
      });
      
      // Log para debugging
      console.log('🔍 Backend Response:', response.data);
      console.log('🔍 Response structure:', {
        users: response.data.users,
        totalItems: response.data.totalItems,
        totalPages: response.data.totalPages
      });
      
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching users:', error);
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || 'Error al obtener la lista de usuarios');
      }
      throw new Error('Error inesperado');
    }
  },

  async registerUser(userData: UserRegistration): Promise<UserRegistrationResponse> {
    try {
      const response = await axios.post(`${config.API_BASE_URL}/users/register`, userData);
      
      console.log('🔍 User Registration Response:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error registering user:', error);
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || 'Error al registrar usuario');
      }
      throw new Error('Error inesperado');
    }
  },

  async toggleFavorite(userId: number): Promise<void> {
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `${config.API_BASE_URL}/users/${userId}/favorites`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || 'Error al cambiar favorito');
      }
      throw new Error('Error inesperado');
    }
  },

  async getUserDetails(userId: number): Promise<User> {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${config.API_BASE_URL}/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      console.log('🔍 User Details Response:', response.data);
      return response.data.user || response.data;
    } catch (error) {
      console.error('❌ Error fetching user details:', error);
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || 'Error al obtener los detalles del usuario');
      }
      throw new Error('Error inesperado');
    }
  },
};

export default userService;
