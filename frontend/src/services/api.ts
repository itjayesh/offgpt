import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const api = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
};

export const chatbotAPI = {
  getAll: () => api.get('/chatbots'),
  getOne: (id: string) => api.get(`/chatbots/${id}`),
  create: (data: any) => api.post('/chatbots', data),
  update: (id: string, data: any) => api.put(`/chatbots/${id}`, data),
  delete: (id: string) => api.delete(`/chatbots/${id}`),
  train: (id: string, data: any) => api.post(`/chatbots/${id}/train`, data),
  chat: (id: string, data: any) => api.post(`/chatbots/${id}/chat`, data),
  getAnalytics: (id: string) => api.get(`/chatbots/${id}/analytics`),
};

export const integrationAPI = {
  getAll: () => api.get('/integrations'),
  getOne: (id: string) => api.get(`/integrations/${id}`),
  create: (data: any) => api.post('/integrations', data),
  update: (id: string, data: any) => api.put(`/integrations/${id}`, data),
  delete: (id: string) => api.delete(`/integrations/${id}`),
  test: (id: string) => api.post(`/integrations/${id}/test`),
};

export const excelAPI = {
  generateFormula: (description: string) =>
    api.post('/excel/generate-formula', { description }),
  validateData: (data: any[], rules: string[]) =>
    api.post('/excel/validate-data', { data, rules }),
  cleanData: (data: any[], operations: string[]) =>
    api.post('/excel/clean-data', { data, operations }),
  generateVBA: (description: string) =>
    api.post('/excel/generate-vba', { description }),
  createTemplate: (data: any) => api.post('/excel/templates', data),
  getTemplates: () => api.get('/excel/templates'),
};

export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data: any) => api.put('/users/profile', data),
  getUsage: () => api.get('/users/usage'),
  upgradePlan: (plan: string) => api.post('/users/upgrade', { plan }),
};

export default api;
