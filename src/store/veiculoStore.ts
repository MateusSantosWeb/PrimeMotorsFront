import { create } from 'zustand';
import axios from 'axios';

export interface Veiculo {
  id: number;
  marca: string;
  modelo: string;
  ano: number;
  cor: string;
  preco: number;
  km: number;
  disponivel: boolean;
  descricao?: string;
  fotoUrl?: string;
}

interface VeiculoStore {
  veiculos: Veiculo[];
  isLoading: boolean;
  error: string | null;
  fetchVeiculos: () => Promise<void>;
  criarVeiculo: (veiculo: Omit<Veiculo, 'id'>) => Promise<void>;
  atualizarVeiculo: (id: number, veiculo: Partial<Veiculo>) => Promise<void>;
  deletarVeiculo: (id: number) => Promise<void>;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function getApiErrorMessage(error: any, fallback: string): string {
  const data = error?.response?.data;
  if (typeof data === 'string' && data.trim()) return data;
  if (data?.message) return data.message;
  const validation = data?.errors;
  if (validation && typeof validation === 'object') {
    const firstKey = Object.keys(validation)[0];
    const first = firstKey ? validation[firstKey]?.[0] : null;
    if (first) return first;
  }
  return fallback;
}

export const useVeiculoStore = create<VeiculoStore>((set, get) => ({
  veiculos: [],
  isLoading: false,
  error: null,

  fetchVeiculos: async () => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/veiculo`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ veiculos: response.data, isLoading: false });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao buscar veículos';
      set({ error: errorMessage, isLoading: false });
    }
  },

  criarVeiculo: async (veiculo) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/veiculo`, veiculo, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const response = await axios.get(`${API_URL}/veiculo`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ veiculos: response.data, isLoading: false });
    } catch (error: any) {
      const errorMessage = getApiErrorMessage(error, 'Erro ao criar veículo');
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  atualizarVeiculo: async (id, veiculo) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem('token');
      await axios.put(`${API_URL}/veiculo/${id}`, veiculo, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const veiculos = get().veiculos.map(v => v.id === id ? { ...v, ...veiculo } : v);
      set({ veiculos, isLoading: false });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao atualizar veículo';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  deletarVeiculo: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/veiculo/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const response = await axios.get(`${API_URL}/veiculo`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ veiculos: response.data, isLoading: false });
    } catch (error: any) {
      const errorMessage = getApiErrorMessage(error, 'Erro ao deletar veículo');
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },
}));
