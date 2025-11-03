// src/api/services.ts
import api from './axiosConfig';

// Types
interface Credentials {
  telephone: string;
  mot_de_passe: string;
}

interface UserData {
  nom?: string;
  telephone: string;
  mot_de_passe: string;
  role?: string;
}

interface CourseData {
  title: string;
  description?: string;
  video_url?: string;
}

// Service d'authentification
export const authService = {
  login: (credentials: Credentials) => api.post('/login', credentials),
  register: (userData: UserData) => api.post('/register', userData),
  logout: () => api.post('/logout'),
  getProfile: () => api.get('/user'),
};

// Service utilisateurs
export const userService = {
  getAll: () => api.get('/users'),
  getById: (id: string | number) => api.get(`/users/${id}`),
  update: (id: string | number, data: Partial<UserData>) => api.put(`/users/${id}`, data),
  delete: (id: string | number) => api.delete(`/users/${id}`),
};

// Service cours
export const courseService = {
  getAll: () => api.get('/courses'),
  getById: (id: string | number) => api.get(`/courses/${id}`),
  create: (data: CourseData) => api.post('/courses', data),
  update: (id: string | number, data: Partial<CourseData>) => api.put(`/courses/${id}`, data),
  delete: (id: string | number) => api.delete(`/courses/${id}`),
};

// Service quiz
export const quizService = {
  getAll: () => api.get('/quizzes'),
  getById: (id: string | number) => api.get(`/quizzes/${id}`),
  create: (data: any) => api.post('/quizzes', data),
  update: (id: string | number, data: any) => api.put(`/quizzes/${id}`, data),
  delete: (id: string | number) => api.delete(`/quizzes/${id}`),
};

// Service paiements
export const paymentService = {
  getAll: () => api.get('/payments'),
  create: (data: any) => api.post('/payments', data),
};

// Service dashboard
export const dashboardService = {
  getStats: () => api.get('/dashboard'),
};

// Service statistiques
export const statistiqueService = {
  getStats: () => api.get('/statistiques'),
};

// Test backend
export const testService = {
  test: () => api.get('/test'),
};
