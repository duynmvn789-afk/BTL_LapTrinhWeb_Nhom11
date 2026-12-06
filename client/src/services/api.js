import axios from 'axios';

const AUTH_STORAGE_KEY = 'sannhanh_user';
const TOKEN_STORAGE_KEY = 'sannhanh_token';

const rawApiUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
const baseURL = rawApiUrl
  ? rawApiUrl.endsWith('/api')
    ? rawApiUrl
    : `${rawApiUrl}/api`
  : '/api';

const api = axios.create({
  baseURL,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
  return config;
});

export function getErrorMessage(err, fallback = 'Đã xảy ra lỗi, vui lòng thử lại') {
  return err?.response?.data?.message || err?.message || fallback;
}

export { AUTH_STORAGE_KEY, TOKEN_STORAGE_KEY };
export default api;
