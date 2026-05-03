// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }
});

// Interceptor : adds JWT token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Interceptor : handles 401
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ─── Auth ────────────────────────────────────────────────
export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
};

// ─── Admin Services ──────────────────────────────────────
export const adminService = {
  // Factures
  getFactures: (params) => api.get('/admin/factures', { params }),
  getFacture: (id) => api.get(`/admin/factures/${id}`),
  createFacture: (data) => api.post('/admin/factures', data),
  updateFacture: (id, data) => api.put(`/admin/factures/${id}`, data),
  deleteFacture: (id) => api.delete(`/admin/factures/${id}`),
  exportPdf: (id) => api.get(`/admin/factures/${id}/pdf`, { responseType: 'blob' }),
  envoyer: (id) => api.post(`/admin/factures/${id}/envoyer`),

  // Clients
  getClients: (params) => api.get('/admin/clients', { params }),
  getClient: (id) => api.get(`/admin/clients/${id}`),
  createClient: (data) => api.post('/admin/clients', data),
  updateClient: (id, data) => api.put(`/admin/clients/${id}`, data),
  deleteClient: (id) => api.delete(`/admin/clients/${id}`),

  // Produits
  getProduits: () => api.get('/admin/produits'),
  createProduit: (data) => api.post('/admin/produits', data),
  updateProduit: (id, data) => api.put(`/admin/produits/${id}`, data),
  deleteProduit: (id) => api.delete(`/admin/produits/${id}`),

  // Devis
  getDevis: (params) => api.get('/admin/devis', { params }),
  createDevis: (data) => api.post('/admin/devis', data),
  deleteDevis: (id) => api.delete(`/admin/devis/${id}`),
  exportDevisPdf: (id) => api.get(`/admin/devis/${id}/pdf`, { responseType: 'blob' }),
  convertir: (id) => api.post(`/admin/devis/${id}/convertir`),

  // Stats
  getStats: () => api.get('/admin/dashboard/stats'),
};

// ─── Client Services ─────────────────────────────────────
export const clientPortalService = {
  getMesFactures: () => api.get('/client/mes-factures'),
  getFacture: (id) => api.get(`/client/mes-factures/${id}`),
  createFacture: (data) => api.post('/client/mes-factures', data),
  exportPdf: (id) => api.get(`/client/mes-factures/${id}/pdf`, { responseType: 'blob' }),
};

export default api;
