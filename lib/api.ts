import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:3000/api',
});

// Otomatis nyelipin Token JWT Admin kalau ada
api.interceptors.request.use((config) => {
  // Nanti kita ambil token dari localStorage yang disimpen pas Login
  const token = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;