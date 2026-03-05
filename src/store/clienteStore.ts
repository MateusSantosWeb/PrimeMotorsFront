import { create } from 'zustand';
import axios from 'axios';

export interface Cliente {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  cpf: string;
  endereco: string;
  cidade: string;
  estado: string;
}

interface ClienteStore {
  clientes: Cliente[];
  isLoading: boolean;
  error: string | null;
  fetchClientes: () => Promise<void>;
  criarCliente: (cliente: Omit<Cliente, 'id'>) => Promise<void>;
  atualizarCliente: (id: number, cliente: Partial<Cliente>) => Promise<void>;
  deletarCliente: (id: number) => Promise<void>;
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

export const useClienteStore = create<ClienteStore>((set, get) => ({
  clientes: [],
  isLoading: false,
  error: null,

  fetchClientes: async () => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/cliente`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ clientes: response.data, isLoading: false });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao buscar clientes';
      set({ error: errorMessage, isLoading: false });
    }
  },

  criarCliente: async (cliente) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/cliente`, {
        nome: cliente.nome,
        email: cliente.email,
        telefone: cliente.telefone,
        cpf: cliente.cpf,
        endereco: cliente.endereco || null,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const response = await axios.get(`${API_URL}/cliente`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ clientes: response.data, isLoading: false });
    } catch (error: any) {
      const errorMessage = getApiErrorMessage(error, 'Erro ao criar cliente');
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  atualizarCliente: async (id, cliente) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem('token');
      await axios.put(`${API_URL}/cliente/${id}`, cliente, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const clientes = get().clientes.map(c => c.id === id ? { ...c, ...cliente } : c);
      set({ clientes, isLoading: false });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao atualizar cliente';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  deletarCliente: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/cliente/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const clientes = get().clientes.filter(c => c.id !== id);
      set({ clientes, isLoading: false });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao deletar cliente';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },
}));
