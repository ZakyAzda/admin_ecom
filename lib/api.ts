import axios from 'axios';

const api = axios.create({
  // ✅ URL dibaca dari environment variable — ubah di .env.local
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'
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