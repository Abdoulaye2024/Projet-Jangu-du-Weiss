// src/pages/Profile.tsx
import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { User } from '../../types';

const Profile: React.FC = () => {
  const authContext = useContext(AuthContext);
  if (!authContext) throw new Error('AuthContext must be used within an AuthProvider');

  const { logout } = authContext;
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async (): Promise<void> => {
      try {
        setLoading(true);
        setError(null);

        const token = localStorage.getItem('token');
        if (!token) {
          setError('Token non trouvé. Veuillez vous reconnecter.');
          return;
        }

        const response = await axios.get<User>('http://127.0.0.1:8000/api/users', {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        });

        setUserData(response.data);
      } catch (err: any) {
        console.error('Erreur lors du chargement du profil :', err);
        setError(err.response?.data?.message || 'Erreur lors du chargement du profil');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  if (error || !userData) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="alert alert-danger text-center" style={{ maxWidth: '500px' }}>
          <i className="bi bi-exclamation-triangle-fill display-4 text-danger mb-3"></i>
          <h4 className="alert-heading">Erreur</h4>
          <p>{error || 'Impossible de récupérer les informations du profil.'}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center min-vh-100 text-white"
      style={{
        background: 'linear-gradient(135deg, #dc3545 0%, #007bff 50%, #6610f2 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 15s ease infinite',
        padding: '20px',
      }}
    >
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          .profile-card {
            backdrop-filter: blur(15px);
            background: rgba(255, 255, 255, 0.15);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
            border-radius: 20px;
            overflow: hidden;
            width: 100%;
            max-width: 500px;
          }
        `}
      </style>

      <div className="card profile-card text-white">
        <div className="card-header text-center py-4" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <div
            className="bg-white rounded-circle mx-auto d-flex justify-content-center align-items-center mb-3 shadow"
            style={{
              width: '100px',
              height: '100px',
              background: 'linear-gradient(135deg, #dc3545, #007bff) !important',
            }}
          >
            <i className="bi bi-person-fill text-primary" style={{ fontSize: '3rem' }}></i>
          </div>
          <h3 className="fw-bold mb-1">{userData.nom}</h3>
          <span className={`badge ${userData.role === 'admin' ? 'bg-warning' : 'bg-info'} fs-6`}>
            {userData.role === 'admin' ? 'Administrateur' : 'Utilisateur'}
          </span>
        </div>

        <div className="card-body p-4">
          <div className="mb-3">
            <i className="bi bi-telephone-fill me-2"></i>
            <strong>Téléphone:</strong> {userData.telephone}
          </div>
          <div className="mb-3">
            <i className="bi bi-person-badge me-2"></i>
            <strong>ID Utilisateur:</strong> {userData.id}
          </div>
          <div className="mb-3">
            <i className="bi bi-calendar-event me-2"></i>
            <strong>Membre depuis:</strong>{' '}
            {userData.created_at
              ? new Date(userData.created_at).toLocaleDateString('fr-FR')
              : 'Non disponible'}
          </div>
          {userData.updated_at && (
            <div className="mb-3">
              <i className="bi bi-arrow-clockwise me-2"></i>
              <strong>Dernière mise à jour:</strong>{' '}
              {new Date(userData.updated_at).toLocaleDateString('fr-FR')}
            </div>
          )}
        </div>

        <div className="card-footer py-3" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <button
            className="btn btn-danger w-100"
            onClick={logout}
          >
            <i className="bi bi-box-arrow-right me-2"></i> Déconnexion
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
