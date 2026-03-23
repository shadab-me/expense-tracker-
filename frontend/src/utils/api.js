import axios from 'axios';

// In production (Vercel), VITE_API_URL is set to the Render backend URL.
// In development, requests go through Vite's proxy (vite.config.js) so base URL is empty.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
});

// Automatically attach JWT token to every request
api.interceptors.request.use((config) => {
  const stored = localStorage.getItem('user');
  if (stored) {
    const { token } = JSON.parse(stored);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
