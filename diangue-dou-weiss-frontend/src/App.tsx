
// src/App.tsx
import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

// Composants
import NavBar from './components/NavBar';
import VideoPlayer from './components/VideoPlayer';
import QuizPage from './components/QuizPage';
// import CourseQuizzes from './components/CourseQuizzes';

// Pages utilisateur
import Accueil from './pages/user/Accueil';
import MesCours from './pages/user/MesCours';
import Calendrier from './pages/user/Calendrier';
import Profil from './pages/user/Profil';

// Pages d'authentification
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Pages admin
import AdminDashboard from './pages/admin/AdminDashboard';
import UsersAdmin from './pages/admin/UsersAdmin';
import CoursAdmin from './pages/admin/CoursAdmin';
import QuizAdmin from './pages/admin/QuizAdmin';
import PaiementAdmin from './pages/admin/PaiementAdmin';

// Types
import { ReactNode } from 'react';
import AdminNavbar from './pages/admin/AdminNavbar';

interface ProtectedRouteProps {
  children: ReactNode;
  adminOnly?: boolean;
}

interface LayoutProps {
  children: ReactNode;
}

// Route protégée
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, adminOnly = false }) => {
  const authContext = useContext(AuthContext);

  if (!authContext) return <div>Erreur de contexte d'authentification</div>;

  const { user, isLoading } = authContext;

  if (isLoading) {
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Chargement...</span>
          </div>
          <p className="mt-3 text-muted">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/accueil" replace />;

  return <>{children}</>;
};

// Layout utilisateur (avec NavBar)
const UserLayout: React.FC<LayoutProps> = ({ children }) => (
  <div className="d-flex flex-column min-vh-100">
    <NavBar />
    <main className="flex-grow-1">{children}</main>
  </div>
);

// Layout plein écran (sans NavBar - pour VideoPlayer et QuizPage)
const FullScreenLayout: React.FC<LayoutProps> = ({ children }) => (
  <div className="min-vh-100">
    {children}
  </div>
);

// Layout admin
const AdminLayout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="d-flex vh-100">
      {/* Sidebar verticale */}
      <AdminNavbar />

      {/* Contenu principal */}
      <main
        className="flex-grow-1 bg-light p-4"
        style={{ minHeight: '100vh', overflowY: 'auto' }}
      >
        {children || <Outlet />}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Route racine */}
        <Route path="/" element={<Navigate to="/accueil" replace />} />

        {/* Routes publiques */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Routes utilisateur protégées AVEC NavBar */}
        <Route
          path="/accueil"
          element={
            <ProtectedRoute>
              <UserLayout>
                <Accueil />
              </UserLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/mes-cours"
          element={
            <ProtectedRoute>
              <UserLayout>
                <MesCours />
              </UserLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/calendrier"
          element={
            <ProtectedRoute>
              <UserLayout>
                <Calendrier />
              </UserLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profil"
          element={
            <ProtectedRoute>
              <UserLayout>
                <Profil />
              </UserLayout>
            </ProtectedRoute>
          }
        />

        {/* Routes plein écran SANS NavBar */}
        <Route
          path="/video"
          element={
            <ProtectedRoute>
              <FullScreenLayout>
                <VideoPlayer />
              </FullScreenLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz/:id"
          element={
            <ProtectedRoute>
              <FullScreenLayout>
                <QuizPage />
              </FullScreenLayout>
            </ProtectedRoute>
          }
        />
        {/* <Route
          path="/quizzes"
          element={
            <ProtectedRoute>
              <FullScreenLayout>
                <CourseQuizzes  />
              </FullScreenLayout>
            </ProtectedRoute>
          }
        /> */}

        {/* Routes administrateur protégées via AdminLayout */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminLayout>
                <Routes>
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="users" element={<UsersAdmin />} />
                  <Route path="cours" element={<CoursAdmin />} />
                  <Route path="quiz" element={<QuizAdmin />} />
                  <Route path="paiements" element={<PaiementAdmin />} />
                  <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
                </Routes>
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Route 404 */}
        <Route
          path="*"
          element={
            <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
              <div className="text-center">
                <h1 className="text-dark">404 - Page non trouvée</h1>
                <p className="text-muted">La page que vous recherchez n'existe pas.</p>
                <a href="/accueil" className="btn btn-primary">
                  Retour à l'accueil
                </a>
              </div>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;