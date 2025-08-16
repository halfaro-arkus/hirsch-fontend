import axios from 'axios';
import { LoginCredentials, LoginResponse } from '../types/auth';
import { config } from '../config/config';

// Configuración base de axios
const API_BASE_URL = config.API_BASE_URL;

const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await axios.post(`${API_BASE_URL}/users/login`, credentials);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || 'Error en el inicio de sesión');
      }
      throw new Error('Error inesperado');
    }
  },

  async logout(): Promise<void> {
    try {
      await axios.post(`${API_BASE_URL}/auth/logout`);
    } catch (error) {
      console.error('Error en logout:', error);
    }
  },

  // Función para validar formato de email
  validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
};

export default authService;
