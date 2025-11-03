
// // src/context/AuthContext.tsx
// import React, { createContext, useState, useEffect, ReactNode } from 'react';
// import { User, LoginData, RegisterData } from '../types';
// import axios from 'axios';

// // Définition complète du type du contexte
// export interface AuthContextType {
//   user: User | null;
//   login: (telephone: string, mot_de_passe: string) => Promise<{ success: boolean; user?: User; message?: string }>;
//   register: (userData: RegisterData) => Promise<{ success: boolean; user?: User; message?: string }>;
//   logout: () => void;
//   isLoading: boolean;
// }

// // Création du contexte avec des valeurs par défaut
// export const AuthContext = createContext<AuthContextType>({
//   user: null,
//   login: async () => ({ success: false, message: 'Non implémenté' }),
//   register: async () => ({ success: false, message: 'Non implémenté' }),
//   logout: () => {},
//   isLoading: true,
// });

// interface AuthProviderProps {
//   children: ReactNode;
// }

// export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [isLoading, setIsLoading] = useState<boolean>(true);

//   // Fonction de login
//   const login = async (telephone: string, mot_de_passe: string): Promise<{ success: boolean; user?: User; message?: string }> => {
//     try {
//       const response = await axios.post<{ user: User; token: string }>(
//         'http://127.0.0.1:8000/api/login',
//         { telephone, mot_de_passe }
//       );

//       const { user: userData, token } = response.data;
      
//       setUser(userData);
//       localStorage.setItem('token', token);
//       localStorage.setItem('user', JSON.stringify(userData));
      
//       return { success: true, user: userData };
//     } catch (error: any) {
//       const message = error.response?.data?.message || 'Erreur de connexion';
//       return { success: false, message };
//     }
//   };

//   // Fonction d'inscription
//   const register = async (userData: RegisterData): Promise<{ success: boolean; user?: User; message?: string }> => {
//     try {
//       const response = await axios.post<{ user: User; token: string }>(
//         'http://127.0.0.1:8000/api/register',
//         userData
//       );

//       const { user: newUser, token } = response.data;
      
//       setUser(newUser);
//       localStorage.setItem('token', token);
//       localStorage.setItem('user', JSON.stringify(newUser));
      
//       return { success: true, user: newUser };
//     } catch (error: any) {
//       const message = error.response?.data?.message || 'Erreur d\'inscription';
//       return { success: false, message };
//     }
//   };

//   // Fonction de déconnexion
//   const logout = (): void => {
//     setUser(null);
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//   };

//   // Vérifier l'authentification au chargement
//   useEffect(() => {
//     const checkAuth = async (): Promise<void> => {
//       try {
//         const token = localStorage.getItem('token');
//         const savedUser = localStorage.getItem('user');

//         if (token && savedUser) {
//           // Optionnel: Vérifier la validité du token avec le backend
//           const userData: User = JSON.parse(savedUser);
//           setUser(userData);
//         }
//       } catch (error) {
//         console.error('Erreur lors de la vérification de l\'authentification:', error);
//         logout();
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     checkAuth();
//   }, []);

//   const contextValue: AuthContextType = {
//     user,
//     login,
//     register,
//     logout,
//     isLoading,
//   };

//   return (
//     <AuthContext.Provider value={contextValue}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


import React, { createContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';
import { RegisterData, LoginResult } from '../types';

interface AuthContextType {
  user: any | null;
  token: string | null;
  login: (telephone: string, mot_de_passe: string) => Promise<LoginResult>;
  register: (data: RegisterData) => Promise<LoginResult>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = 'http://127.0.0.1:8000/api';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<any | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState<string | null>(() => localStorage.getItem('auth_token'));

  // Configure axios avec le token
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('auth_token', token);
    } else {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('auth_token');
    }
  }, [token]);

  const login = async (telephone: string, mot_de_passe: string): Promise<LoginResult> => {
    try {
      const response = await axios.post(`${API_URL}/login`, { telephone, mot_de_passe });
      const { user, token } = response.data;

      setUser(user);
      setToken(token);
      localStorage.setItem('user', JSON.stringify(user));

      return { success: true };
    } catch (err: any) {
      const message = err.response?.data?.message || 'Erreur de connexion';
      return { success: false, message };
    }
  };

  const register = async (data: RegisterData): Promise<LoginResult> => {
    try {
      const response = await axios.post(`${API_URL}/register`, data);
      return { success: true, message: 'Inscription réussie !' };
    } catch (err: any) {
      const message = err.response?.data?.message || 'Erreur lors de l’inscription';
      return { success: false, message };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('auth_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
