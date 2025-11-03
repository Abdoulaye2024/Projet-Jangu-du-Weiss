// import axios, { InternalAxiosRequestConfig } from 'axios';

// const api = axios.create({
//   baseURL: 'http://localhost:8000/api',
//   headers: {
//     'Content-Type': 'application/json',
//     'Accept': 'application/json',
//   },
// });

// // Typage de config pour TypeScript
// api.interceptors.request.use(
//   (config: InternalAxiosRequestConfig) => {
//     const token = localStorage.getItem('token');
//     if (token && config.headers) {
//       // cast headers to any because Axios internal header types differ between versions
//       (config.headers as any).Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// export default api;

// src/api/axiosConfig.ts
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Intercepteur pour le token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercepteur pour les erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Services API
export const authService = {
  login: (credentials: { telephone: string; mot_de_passe: string }) => 
    api.post('/login', credentials),
  register: (userData: any) => api.post('/register', userData),
};

export const userService = {
  getAll: () => api.get('/users'),
  getById: (id: number) => api.get(`/users/${id}`),
  delete: (id: number) => api.delete(`/users/${id}`),
};

export const courseService = {
  getAll: () => api.get('/courses'),
  getById: (id: number) => api.get(`/courses/${id}`),
  create: (data: any) => api.post('/courses', data),
  update: (id: number, data: any) => api.put(`/courses/${id}`, data),
  delete: (id: number) => api.delete(`/courses/${id}`),
};

export const quizService = {
  getAll: () => api.get('/quizzes'),
  getById: (id: number) => api.get(`/quizzes/${id}`),
  create: (data: any) => api.post('/quizzes', data),
  delete: (id: number) => api.delete(`/quizzes/${id}`),
};

export const paymentService = {
  getAll: () => api.get('/payments'),
  create: (data: any) => api.post('/payments', data),
};

export const dashboardService = {
  getStats: () => api.get('/dashboard'),
};

export default api;