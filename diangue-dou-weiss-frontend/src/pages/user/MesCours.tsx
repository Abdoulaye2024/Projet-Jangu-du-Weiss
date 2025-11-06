
// // src/pages/user/MesCours.tsx
// import React, { useState, useEffect } from 'react';
// import { courseService } from '../../api/axiosConfig';
// import { Course } from '../../types';

// const MesCours: React.FC = () => {
//   const [courses, setCourses] = useState<Course[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);

//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   const fetchCourses = async (): Promise<void> => {
//     try {
//       const response = await courseService.getAll();
//       setCourses(response.data);
//     } catch (error) {
//       console.error('Erreur chargement cours:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <div className="spinner-border text-primary" role="status">
//           <span className="visually-hidden">Chargement...</span>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container-fluid py-4">
//       <div className="row">
//         <div className="col-12">
//           <h1 className="h2 mb-4">Mes Cours</h1>
          
//           <div className="row">
//             {courses.map((course) => (
//               <div key={course.id} className="col-md-6 col-lg-4 mb-4">
//                 <div className="card h-100">
//                   <div className="card-body">
//                     <h5 className="card-title">{course.titre}</h5>
//                     <p className="card-text">{course.description}</p>
//                     <div className="mt-auto">
//                       <button className="btn btn-primary me-2">Voir le cours</button>
//                       <button className="btn btn-outline-secondary">Quiz</button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MesCours;


// src/pages/user/MesCours.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { courseService } from '../../api/services';
import { Course } from '../../types';

const MesCours: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async (): Promise<void> => {
    try {
      setLoading(true);
      const response = await courseService.getAll();
      setCourses(response.data);
    } catch (error) {
      console.error('Erreur chargement cours:', error);
      setError('Erreur lors du chargement des cours');
    } finally {
      setLoading(false);
    }
  };

  const handleWatchVideo = (course: Course) => {
    if (course.video_url) {
      navigate('/video', { state: { course } });
    } else {
      alert('Aucune vidéo disponible pour ce cours');
    }
  };

  const handleTakeQuiz = (course: Course) => {
    // Redirection vers la page quiz avec l'ID du cours
    navigate(`/quiz/${course.id}`, { state: { course } });
  };

  if (loading) {
    return (
      <div 
        className="d-flex justify-content-center align-items-center min-vh-100 text-white"
        style={{
          background: 'linear-gradient(135deg, #dc3545 0%, #007bff 100%)',
        }}
      >
        <div className="text-center">
          <div className="spinner-border text-white mb-3" role="status">
            <span className="visually-hidden">Chargement...</span>
          </div>
          <p>Chargement de vos cours...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div 
        className="d-flex justify-content-center align-items-center min-vh-100 text-white"
        style={{
          background: 'linear-gradient(135deg, #dc3545 0%, #007bff 100%)',
        }}
      >
        <div className="text-center">
          <i className="bi bi-exclamation-triangle display-4 text-warning mb-3"></i>
          <h4>Erreur de chargement</h4>
          <p className="mb-3">{error}</p>
          <button 
            className="btn btn-outline-light"
            onClick={fetchCourses}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-vh-100 py-4"
      style={{
        background: 'linear-gradient(135deg, #dc3545 0%, #007bff 100%)',
      }}
    >
      <div className="container">
        {/* En-tête */}
        <div className="text-center text-white mb-5">
          <h1 className="display-5 fw-bold mb-3">
            <i className="bi bi-play-btn-fill me-3"></i>
            Mes Cours
          </h1>
          <p className="lead">Découvrez et suivez vos cours en ligne</p>
          
          {/* Statistiques rapides */}
          <div className="row justify-content-center mb-4">
            <div className="col-auto">
              <div className="bg-white bg-opacity-20 rounded-pill px-4 py-2">
                <span className="fw-bold">{courses.length}</span> cours disponibles
              </div>
            </div>
            <div className="col-auto">
              <div className="bg-white bg-opacity-20 rounded-pill px-4 py-2">
                <span className="fw-bold">
                  {courses.filter(c => c.video_url).length}
                </span> avec vidéos
              </div>
            </div>
          </div>
        </div>

        {/* Grille des cours */}
        <div className="row g-4">
          {courses.length > 0 ? (
            courses.map((course) => (
              <div key={course.id} className="col-12 col-md-6 col-lg-4">
                <div 
                  className="card h-100 shadow-lg border-0"
                  style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 12px 25px rgba(0, 0, 0, 0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
                  }}
                >
                  {/* Badge de statut */}
                  <div className="card-header bg-transparent border-0 pt-3 pb-0">
                    <div className="d-flex justify-content-between align-items-center">
                      <span 
                        className={`badge ${
                          course.video_url ? 'bg-success' : 'bg-secondary'
                        }`}
                      >
                        <i className={`bi ${
                          course.video_url ? 'bi-play-circle-fill' : 'bi-x-circle'
                        } me-1`}></i>
                        {course.video_url ? 'Vidéo disponible' : 'Sans vidéo'}
                      </span>
                      <span className="text-muted small">#{course.id}</span>
                    </div>
                  </div>

                  <div className="card-body d-flex flex-column">
                    {/* Titre du cours */}
                    <h5 className="card-title fw-bold text-dark mb-3">
                      {course.titre}
                    </h5>

                    {/* Description */}
                    <p className="card-text text-muted flex-grow-1">
                      {course.description ? (
                        course.description.length > 120 
                          ? `${course.description.substring(0, 120)}...` 
                          : course.description
                      ) : (
                        <span className="fst-italic">
                          Aucune description disponible
                        </span>
                      )}
                    </p>

                    {/* Date de création */}
                    {course.created_at && (
                      <div className="mt-2 mb-3">
                        <small className="text-muted">
                          <i className="bi bi-calendar3 me-1"></i>
                          Ajouté le {new Date(course.created_at).toLocaleDateString('fr-FR')}
                        </small>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="mt-auto pt-3">
                      <div className="d-grid gap-2">
                        {/* Bouton Voir le cours */}
                        <button 
                          className={`btn ${
                            course.video_url 
                              ? 'btn-primary' 
                              : 'btn-outline-secondary'
                          } d-flex align-items-center justify-content-center`}
                          onClick={() => handleWatchVideo(course)}
                          disabled={!course.video_url}
                        >
                          <i className="bi bi-play-circle me-2"></i>
                          {course.video_url ? 'Regarder le cours' : 'Vidéo indisponible'}
                        </button>

                        {/* Bouton Quiz */}
                        <button 
                          className="btn btn-outline-warning d-flex align-items-center justify-content-center"
                          onClick={() => handleTakeQuiz(course)}
                        >
                          <i className="bi bi-question-circle me-2"></i>
                          Passer le quiz
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Pied de carte avec progression */}
                  <div className="card-footer bg-transparent border-0 pt-0">
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        <i className="bi bi-clock me-1"></i>
                        Durée: ~30 min
                      </small>
                      <div className="progress flex-grow-1 mx-2" style={{ height: '4px' }}>
                        <div 
                          className="progress-bar bg-success" 
                          style={{ width: '0%' }}
                          title="Progression: 0%"
                        ></div>
                      </div>
                      <small className="text-muted">0%</small>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            // État vide
            <div className="col-12">
              <div 
                className="text-center text-white py-5 rounded-4"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <i className="bi bi-inbox display-1 opacity-50 mb-3"></i>
                <h3 className="mb-3">Aucun cours disponible</h3>
                <p className="lead mb-4">
                  Vous n'avez pas encore de cours assignés à votre compte.
                </p>
                <button className="btn btn-outline-light">
                  <i className="bi bi-info-circle me-2"></i>
                  Contacter l'administrateur
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer avec informations supplémentaires */}
        {courses.length > 0 && (
          <div className="text-center mt-5 pt-4">
            <div 
              className="bg-white bg-opacity-10 rounded-3 p-4 d-inline-block"
            >
              <p className="text-white mb-2">
                <i className="bi bi-info-circle me-2"></i>
                Vous avez {courses.length} cours dans votre bibliothèque
              </p>
              <small className="text-white-50">
                Cliquez sur "Regarder le cours" pour commencer votre apprentissage
              </small>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MesCours;