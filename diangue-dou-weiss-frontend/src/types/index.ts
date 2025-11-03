// src/types/index.ts
export interface User {
  id: number;
  nom: string;
  telephone: string;
  role: 'user' | 'admin';
  created_at?: string;
  updated_at?: string;
}

export interface Course {
  id: number;
  titre: string;
  description: string;
  video_url: string;
  user_id: number;
  created_at?: string;
  updated_at?: string;
}

export interface Quiz {
  id: number;
  titre: string;
  cours_id: number;
  questions: Question[];
  created_at?: string;
  updated_at?: string;
}

export interface Question {
  question: string;
  reponse: string;
}

export interface Payment {
  id: number;
  user_id: number;
  montant: number;
  methode: 'wave' | 'orange';
  statut: 'success' | 'pending' | 'failed';
  reference: string;
  created_at?: string;
  updated_at?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (telephone: string, mot_de_passe: string) => Promise<{ success: boolean; user?: User; message?: string }>;
  register: (userData: RegisterData) => Promise<{ success: boolean; user?: User; message?: string }>;
  logout: () => void;
  isLoading: boolean;
}

export interface RegisterData {
  nom: string;
  telephone: string;
  mot_de_passe: string;
  role: 'user' | 'admin';
}

export interface LoginResult {
  success: boolean;
  message?: string;
}

export interface LoginData {
  telephone: string;
  mot_de_passe: string;
}