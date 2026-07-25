import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const leadService = {
  createLead: async (leadData) => {
    const response = await api.post('/leads', leadData);
    return response.data;
  },
  
  getLeads: async (searchQuery = '') => {
    if (searchQuery.trim()) {
      const response = await api.get('/leads/search', { params: { keyword: searchQuery } });
      return response.data;
    }
    const response = await api.get('/leads');
    return response.data;
  },
  
  updateStatus: async (id, status) => {
    const response = await api.patch(`/leads/${id}/status`, null, {
      params: { status },
    });
    return response.data;
  },
  
  getStats: async () => {
    const response = await api.get('/leads/stats');
    return response.data;
  },
  
  deleteLead: async (id) => {
    await api.delete(`/leads/${id}`);
  },
};

export default api;
