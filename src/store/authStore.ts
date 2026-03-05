import { create } from 'zustand';
import axios from 'axios';

interface User {
  id: number;
  email: string;
  nome: string;
  role: string;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, senha: string) => Promise<void>;
  register: (email: string, senha: string, nome: string, confirmarSenha: string) => Promise<void>;
  logout: () => void;
  setToken: (token: string) => void;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isLoading: false,
  error: null,

  login: async (email: string, senha: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/Usuario/Login`, {
        email,
        senha,
      });
      const { token, usuario } = response.data;
      localStorage.setItem('token', token);
      set({ token, user: usuario, isLoading: false });
    } catch (error: any) {
      const errorMessage = error.response?.status === 404
        ? 'Endpoint de login não encontrado na API (/api/Usuario/Login).'
        : error.response?.data?.message || 'Erro ao fazer login';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  register: async (email: string, senha: string, nome: string, confirmarSenha: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/Usuario/Registrar`, {
        email,
        senha,
        nome,
        confirmarSenha,
      });
      if (response.data?.token && response.data?.usuario) {
        const { token, usuario } = response.data;
        localStorage.setItem('token', token);
        set({ token, user: usuario, isLoading: false });
        return;
      }

      // API atual retorna apenas mensagem de sucesso no cadastro
      set({ isLoading: false, error: null });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao registrar';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },

  setToken: (token: string) => {
    localStorage.setItem('token', token);
    set({ token });
  },
}));
