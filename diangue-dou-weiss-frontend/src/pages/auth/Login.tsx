// src/pages/auth/Login.tsx
import React, { useState, useContext } from 'react';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    telephone: '',
    mot_de_passe: ''
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const authContext = useContext(AuthContext);
  const navigate = useNavigate();

  if (!authContext) {
    return <div>Erreur de contexte d'authentification</div>;
  }

  const { user, login } = authContext;

  // Redirection si déjà connecté
  if (user) {
    return <Navigate to="/accueil" replace />;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const result = await login(formData.telephone, formData.mot_de_passe);
    
    if (result.success) {
      navigate('/accueil');
    } else {
      setError(result.message || 'Erreur de connexion');
    }
    
    setIsSubmitting(false);
  };

  return (
    <div
      className="bg-light d-flex align-items-center justify-content-center"
      style={{
        minHeight: '100vh',
        height: '100vh',
        overflow: 'hidden',
        padding: '2rem'
      }}
    >
      <div className="container" style={{ maxWidth: '480px' }}>
        <div className="card shadow-lg border-0 rounded-4 w-100">
          {/* Header */}
          <div className="card-header bg-danger text-white py-4 rounded-top-4 text-center">
            <i className="bi bi-person-check-fill display-4 mb-2"></i>
            <h1 className="h2 fw-bold mb-1">Connexion</h1>
            <p className="mb-0 opacity-75">Accédez à votre compte</p>
          </div>

          {/* Body */}
          <div className="card-body p-4 p-md-5">
            {error && (
              <div className="alert alert-danger d-flex align-items-center" role="alert">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                <div>
                  <strong>Erreur :</strong> {error}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                {/* Téléphone */}
                <div className="col-12">
                  <label htmlFor="telephone" className="form-label fw-semibold text-dark">
                    <i className="bi bi-phone-fill text-danger me-2"></i>
                    Téléphone
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0">
                      <i className="bi bi-telephone text-muted"></i>
                    </span>
                    <input
                      id="telephone"
                      name="telephone"
                      type="tel"
                      required
                      className="form-control border-start-0 ps-0"
                      placeholder="Votre numéro de téléphone"
                      value={formData.telephone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Mot de passe */}
                <div className="col-12">
                  <label htmlFor="mot_de_passe" className="form-label fw-semibold text-dark">
                    <i className="bi bi-lock-fill text-danger me-2"></i>
                    Mot de passe
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0">
                      <i className="bi bi-key text-muted"></i>
                    </span>
                    <input
                      id="mot_de_passe"
                      name="mot_de_passe"
                      type="password"
                      required
                      className="form-control border-start-0 ps-0"
                      placeholder="Votre mot de passe"
                      value={formData.mot_de_passe}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Bouton */}
                <div className="col-12 mt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-danger btn-lg w-100 fw-semibold py-3"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Connexion...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-box-arrow-in-right me-2"></i>
                        Se connecter
                      </>
                    )}
                  </button>
                </div>

                {/* Lien inscription */}
                <div className="col-12 text-center">
                  <hr className="my-4" />
                  <p className="text-muted mb-0">
                    Pas de compte ?{' '}
                    <Link to="/register" className="text-danger fw-semibold text-decoration-none">
                      <i className="bi bi-person-plus me-1"></i>
                      S'inscrire
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
