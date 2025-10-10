import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// 자동으로 환경 감지
const API_URL = process.env.NODE_ENV === 'production'
  ? '/api'  // Vercel 배포 시 같은 도메인 사용
  : 'http://localhost:3000/api'; // 로컬 개발

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
};

// User API
export const userAPI = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (userData) => api.put('/user/profile', userData),
  uploadPhoto: (formData) => api.post('/user/photo', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

// Matching API
export const matchingAPI = {
  getPotentialMatches: () => api.get('/matching/potential'),
  likeUser: (userId) => api.post(`/matching/like/${userId}`),
  passUser: (userId) => api.post(`/matching/pass/${userId}`),
  getMatches: () => api.get('/matching/matches'),
};

// Chat API
export const chatAPI = {
  getChats: () => api.get('/chat'),
  getMessages: (chatId) => api.get(`/chat/${chatId}/messages`),
  sendMessage: (chatId, message) => api.post(`/chat/${chatId}/messages`, message),
  translateMessage: (text, targetLang) => api.post('/chat/translate', { text, targetLang }),
};

// Anniversary API
export const anniversaryAPI = {
  getAnniversaries: () => api.get('/anniversary'),
  createAnniversary: (data) => api.post('/anniversary', data),
  updateAnniversary: (id, data) => api.put(`/anniversary/${id}`, data),
  deleteAnniversary: (id) => api.delete(`/anniversary/${id}`),
};

// Wishlist API
export const wishlistAPI = {
  getWishes: () => api.get('/wishlist'),
  createWish: (data) => api.post('/wishlist', data),
  likeWish: (id) => api.post(`/wishlist/${id}/like`),
  deleteWish: (id) => api.delete(`/wishlist/${id}`),
};

export default api;

