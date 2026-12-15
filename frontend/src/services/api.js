import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

export const getErrorMessage = (error) => {
  if (error.code === 'ERR_NETWORK' || error.code === 'ECONNABORTED') {
    return 'Cannot reach the server. Check that the backend is running.';
  }
  if (error.response?.status === 404) {
    return error.response.data?.message || 'The requested record was not found.';
  }
  return error.response?.data?.message || error.message || 'Something went wrong. Please try again.';
};

export const getFieldErrors = (error) => error.response?.data?.errors || {};

export const applicationApi = {
  list: (params) => api.get('/applications', { params }).then((res) => res.data),
  get: (id) => api.get(`/applications/${id}`).then((res) => res.data),
  create: (data) => api.post('/applications', data).then((res) => res.data),
  update: (id, data) => api.put(`/applications/${id}`, data).then((res) => res.data),
  remove: (id) => api.delete(`/applications/${id}`).then((res) => res.data),
  stats: () => api.get('/applications/stats').then((res) => res.data),
};
