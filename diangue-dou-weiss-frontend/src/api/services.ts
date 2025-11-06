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
// export const courseService = {
//   getAll: () => api.get('/courses'),
//   getById: (id: string | number) => api.get(`/courses/${id}`),
//   create: (data: CourseData) => api.post('/courses', data),
//   update: (id: string | number, data: Partial<CourseData>) => api.put(`/courses/${id}`, data),
//   delete: (id: string | number) => api.delete(`/courses/${id}`),
// };

  interface CourseData {
    titre: string;
    description?: string;
    video?: File; // on utilise "video" et non "video_url"
  }

  export const courseService = {
    getAll: () => api.get('/courses'),
    getById: (id: string | number) => api.get(`/courses/${id}`),
    create: (data: FormData) => api.post('/courses', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
    update: (id: string | number, data: FormData) => api.post(`/courses/${id}?_method=PUT`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
    delete: (id: string | number) => api.delete(`/courses/${id}`),
  };
// Service quiz
// export const quizService = {
//   getAll: () => api.get('/quizzes'),
//   getById: (id: string | number) => api.get(`/quizzes/${id}`),
//   create: (data: any) => api.post('/quizzes', data),
//   update: (id: string | number, data: any) => api.put(`/quizzes/${id}`, data),
//   delete: (id: string | number) => api.delete(`/quizzes/${id}`),
// };
export interface Question {
  question: string;
  type: "choix_multiple" | "vrai_faux" | "texte_libre";
  reponse_correcte: string;
  points: number;
  options?: string[]; // optionnel, seulement pour choix_multiple
}

export interface Quiz {
  id?: number;
  titre: string;
  description?: string;
  cours_id: number;
  questions: Question[];
}

export const quizService = {
  // 🔹 Récupérer tous les quiz
  getAll: () => api.get<Quiz[]>("/quizzes"),

  // 🔹 Récupérer un quiz spécifique par ID
  getById: (id: number | string) => api.get<Quiz>(`/quizzes/${id}`),

  // 🔹 Créer un nouveau quiz
  create: (data: Quiz) => api.post("/quizzes", data),

  // 🔹 Modifier un quiz existant
  update: (id: number | string, data: Quiz) => api.put(`/quizzes/${id}`, data),

  // 🔹 Supprimer un quiz
  delete: (id: number | string) => api.delete(`/quizzes/${id}`),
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
