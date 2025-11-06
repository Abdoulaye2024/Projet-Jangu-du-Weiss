
// // src/api/axiosConfig.ts
// import axios from 'axios';

// const API_BASE_URL = 'http://localhost:8000/api';

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//     'Accept': 'application/json',
//   },
// });

// // Intercepteur pour le token
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Intercepteur pour les erreurs
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//       window.location.href = '/login';
//     }
//     return Promise.reject(error);
//   }
// );

// // Services API
// export const authService = {
//   login: (credentials: { telephone: string; mot_de_passe: string }) => 
//     api.post('/login', credentials),
//   register: (userData: any) => api.post('/register', userData),
// };

// export const userService = {
//   getAll: () => api.get('/users'),
//   getById: (id: number) => api.get(`/users/${id}`),
//   delete: (id: number) => api.delete(`/users/${id}`),
// };

// export const courseService = {
//   getAll: () => api.get('/courses'),
//   getById: (id: number) => api.get(`/courses/${id}`),
//   create: (data: any) => api.post('/courses', data),
//   update: (id: number, data: any) => api.put(`/courses/${id}`, data),
//   delete: (id: number) => api.delete(`/courses/${id}`),
// };

// export const quizService = {
//   getAll: () => api.get('/quizzes'),
//   getById: (id: number) => api.get(`/quizzes/${id}`),
//   create: (data: any) => api.post('/quizzes', data),
//   delete: (id: number) => api.delete(`/quizzes/${id}`),
// };

// export const paymentService = {
//   getAll: () => api.get('/payments'),
//   create: (data: any) => api.post('/payments', data),
// };

// export const dashboardService = {
//   getStats: () => api.get('/dashboard'),
// };

// export default api;

import axios from 'axios';

// 🧩 Base URL de ton backend Laravel
const API_BASE_URL = 'http://127.0.0.1:8000/api'; // ✅ utilise 127.0.0.1 au lieu de localhost pour éviter les soucis CORS

// 🧱 Création de l’instance Axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// 🔑 Intercepteur pour ajouter le token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token'); // ✅ cohérent avec Laravel Sanctum / JWT
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 🚨 Intercepteur pour gérer les erreurs globales
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Déconnexion automatique si le token est expiré
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

//
// 🔹 Services API
//

// 🔸 Authentification
export const authService = {
  login: (credentials: { telephone: string; mot_de_passe: string }) =>
    api.post('/login', credentials),

  register: (userData: {
    nom?: string;
    telephone: string;
    mot_de_passe: string;
    role?: string;
  }) => api.post('/register', userData),

  logout: () => api.post('/logout'),

  getProfile: () => api.get('/user'),
};

// 🔸 Utilisateurs
export const userService = {
  getAll: () => api.get('/users'),
  getById: (id: number | string) => api.get(`/users/${id}`),
  update: (id: number | string, data: any) => api.put(`/users/${id}`, data),
  delete: (id: number | string) => api.delete(`/users/${id}`),
};

// 🔸 Cours
export const courseService = {
  getAll: () => api.get('/courses'),
  getById: (id: number | string) => api.get(`/courses/${id}`),
  create: (data: FormData) => api.post('/courses', data, {
    headers: { 'Content-Type': 'multipart/form-data' }, // ✅ pour upload vidéo
  }),
  update: (id: number | string, data: FormData) => api.post(`/courses/${id}?_method=PUT`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }, // ✅ support Laravel PUT
  }),
  delete: (id: number | string) => api.delete(`/courses/${id}`),
};

// 🔸 Quiz
export const quizService = {
  getAll: () => api.get('/quizzes'),
  getById: (id: number | string) => api.get(`/quizzes/${id}`),
  create: (data: any) => api.post('/quizzes', data),
  update: (id: number | string, data: any) => api.put(`/quizzes/${id}`, data),
  delete: (id: number | string) => api.delete(`/quizzes/${id}`),
};

// 🔸 Paiements
export const paymentService = {
  getAll: () => api.get('/payments'),
  create: (data: any) => api.post('/payments', data),
};

// 🔸 Dashboard
export const dashboardService = {
  getStats: () => api.get('/dashboard'),
};

export default api;
