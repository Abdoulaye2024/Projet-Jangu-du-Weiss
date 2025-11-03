// src/pages/user/Accueil.tsx
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { courseService, dashboardService } from '../../api/services'; // <- correct import
// Si tu as un type global Course, tu peux l'importer ; sinon on le redéfinit ici
interface Course {
  id: number | string;
  titre: string;
  description?: string;
  video_url?: string;
}

const Accueil: React.FC = () => {
  const [recentCourses, setRecentCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [stats, setStats] = useState({
    courses_count: 0,
    quizzes_completed: 0,
    progress: 0,
  });

  const authContext = useContext(AuthContext);
  if (!authContext) {
    return <div>Erreur de contexte d'authentification</div>;
  }
  const { user } = authContext;

  useEffect(() => {
    fetchDashboardData();
    // Ajuste le padding-top du body en fonction de la navbar fixe (si tu veux la méthode JS)
    const nav = document.querySelector('.navbar');
    if (nav) {
      document.body.style.paddingTop = `${(nav as HTMLElement).clientHeight}px`;
    }
    return () => {
      // optional : reset padding si le composant est démonté
      // document.body.style.paddingTop = '';
    };
  }, []);

  const fetchDashboardData = async (): Promise<void> => {
    try {
      const [coursesResponse, statsResponse] = await Promise.all([
        courseService.getAll(),
        dashboardService.getStats(),
      ]);
      setRecentCourses(Array.isArray(coursesResponse.data) ? coursesResponse.data.slice(0, 3) : []);
      setStats(statsResponse.data ?? stats);
    } catch (error) {
      console.error('Erreur chargement dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh' }}>
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  const greetingName = user?.nom ?? 'Utilisateur';

  return (
    <div className="container-fluid py-5" style={{ background: '#f7f9fb', minHeight: '100vh' }}>
      {/* Header */}
      <div className="row align-items-center mb-4">
        <div className="col-12 col-md-8">
          <div className="d-flex align-items-center">
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                background: 'linear-gradient(135deg,#e63946 0%,#1d3557 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: 28,
                marginRight: 16,
                boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
                flexShrink: 0,
              }}
            >
              {greetingName.charAt(0).toUpperCase()}
            </div>

            <div>
              <h1 className="mb-1" style={{ color: '#1d3557', fontWeight: 700 }}>
                Bonjour, {greetingName} 👋
              </h1>
              <p className="mb-0 text-muted" style={{ maxWidth: 760 }}>
                Bienvenue sur <strong>Diang-dou-weiss</strong> — une plateforme dédiée à l'alphabétisation
                pour les personnes analphabètes. Apprenez à votre rythme avec des vidéos claires,
                des quiz simples et un parcours pédagogique accessible.
              </p>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4 text-md-end mt-3 mt-md-0">
          <button className="btn btn-danger btn-lg me-2">Découvrir les cours</button>
          <button className="btn btn-outline-primary btn-lg">Mon profil</button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="row mb-5">
        <StatCard title="Cours Suivis" value={stats.courses_count} bg="primary" />
        <StatCard title="Quiz Complétés" value={stats.quizzes_completed} bg="danger" />
        <StatCard title="Progression" value={`${stats.progress}%`} bg="light" darkText />
      </div>

      {/* Description / Mission */}
      <div className="row mb-5">
        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h3 className="fw-bold text-primary">À propos de Diang-dou-weiss</h3>
              <p className="text-muted">
                Diang-dou-weiss est conçue pour les personnes analphabètes : interface visuelle simple,
                boutons larges, vidéos parlées et quiz adaptés. Notre approche : rendre l'apprentissage
                accessible, non intimidant, et utile pour la vie quotidienne (lecture, écriture, calculs).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Cours récents */}
      <div className="row">
        <div className="col-12">
          <h4 className="mb-3 text-primary fw-bold">Cours récents</h4>
          <div className="row">
            {recentCourses.length ? (
              recentCourses.map((course) => (
                <div key={course.id} className="col-12 col-md-6 col-lg-4 mb-4">
                  <div className="card h-100 border-0 shadow-sm" style={{ overflow: 'hidden' }}>
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title">{course.titre}</h5>
                      <p className="card-text text-muted small" style={{ flex: 1 }}>
                        {course.description}
                      </p>
                      <div className="d-grid">
                        <button className="btn btn-primary btn-lg fw-bold">Commencer</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12">
                <p className="text-muted">Aucun cours disponible pour le moment.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accueil;

/* ---------- petites sous-parties ---------- */

const StatCard: React.FC<{ title: string; value: number | string; bg?: 'primary' | 'danger' | 'light'; darkText?: boolean }> =
  ({ title, value, bg = 'primary', darkText = false }) => {
    const bgClass = bg === 'light' ? 'bg-light' : `bg-${bg} text-white`;
    const textClass = darkText ? 'text-dark' : 'text-white';
    return (
      <div className="col-12 col-md-4 mb-3">
        <div className={`card shadow-sm ${bgClass}`} style={{ borderLeft: '6px solid #e63946' }}>
          <div className="card-body text-center">
            <h6 className={`card-title fw-semibold ${darkText ? 'text-muted' : ''}`}>{title}</h6>
            <div className={`display-5 fw-bold ${textClass}`}>{value}</div>
          </div>
        </div>
      </div>
    );
  };
