
import React, { createContext, useState, ReactNode, useContext } from "react";
import { Navigate } from "react-router-dom";

// Types for user and auth context
interface User {
  nom: string;
  role: "admin" | "user";
}

interface AuthContextType {
  user: User | null;
  login: (telephone: string, mot_de_passe: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export const AuthProvider: React.FC<Props> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (telephone: string, mot_de_passe: string) => {
    // Placeholder: here you'd call your API
    if (telephone === "admin" && mot_de_passe === "1234") {
      setUser({ nom: "Admin", role: "admin" });
      return { success: true };
    }
    if (telephone === "user" && mot_de_passe === "1234") {
      setUser({ nom: "Utilisateur", role: "user" });
      return { success: true };
    }
    return { success: false, message: "Identifiants incorrects" };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ProtectedRoute: named export to match how it's imported in App.tsx
interface ProtectedRouteProps {
  children: ReactNode;
  adminOnly?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, adminOnly = false }) => {
  const ctx = useContext(AuthContext);
  // If context is not provided, treat as not authenticated
  const user = ctx?.user ?? null;

  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== "admin") return <Navigate to="/accueil" replace />;

  return <>{children}</>;
};
