// src/pages/auth/Register.tsx
import React, { useState, useContext } from 'react';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { RegisterData } from '../../types';

const Register: React.FC = () => {
  const [formData, setFormData] = useState<RegisterData>({
    nom: '',
    telephone: '',
    mot_de_passe: '',
    role: 'user'
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  const authContext = useContext(AuthContext);
  const navigate = useNavigate();

  if (!authContext) return <div>Erreur de contexte d'authentification</div>;

  const { user, register } = authContext;

  // Redirection si déjà connecté
  if (user) return <Navigate to="/accueil" replace />;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess('');

    const result = await register(formData);

    if (result.success) {
      setSuccess('Compte créé avec succès ! Veuillez vous connecter...');
      setTimeout(() => navigate('/login'), 2000); // redirection vers login
    } else {
      setError(result.message || "Erreur d'inscription");
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-vh-100 bg-light d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-8 col-xl-7">
            <div className="card shadow-lg border-0 rounded-3">
              <div className="card-header bg-danger text-white py-4 rounded-top-3 text-center">
                <i className="bi bi-person-plus-fill display-4 mb-3"></i>
                <h1 className="h2 fw-bold mb-2">Créer un compte</h1>
                <p className="mb-0 opacity-75">Rejoignez Diang-dou-weiss</p>
              </div>

              <div className="card-body p-4 p-md-5">
                {error && (
                  <div className="alert alert-danger d-flex align-items-center" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    <div><strong>Erreur :</strong> {error}</div>
                  </div>
                )}
                {success && (
                  <div className="alert alert-success d-flex align-items-center" role="alert">
                    <i className="bi bi-check-circle-fill me-2"></i>
                    <div><strong>Succès :</strong> {success}</div>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    {/* Nom */}
                    <div className="col-md-6">
                      <label htmlFor="nom" className="form-label fw-semibold text-dark">
                        <i className="bi bi-person-fill text-danger me-2"></i>Nom complet
                      </label>
                      <input
                        type="text"
                        id="nom"
                        name="nom"
                        required
                        placeholder="Votre nom complet"
                        className="form-control"
                        value={formData.nom}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Téléphone */}
                    <div className="col-md-6">
                      <label htmlFor="telephone" className="form-label fw-semibold text-dark">
                        <i className="bi bi-phone-fill text-danger me-2"></i>Téléphone
                      </label>
                      <input
                        type="tel"
                        id="telephone"
                        name="telephone"
                        required
                        placeholder="Ex: 771234567"
                        className="form-control"
                        value={formData.telephone}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Mot de passe */}
                    <div className="col-md-6">
                      <label htmlFor="mot_de_passe" className="form-label fw-semibold text-dark">
                        <i className="bi bi-lock-fill text-danger me-2"></i>Mot de passe
                      </label>
                      <input
                        type="password"
                        id="mot_de_passe"
                        name="mot_de_passe"
                        required
                        minLength={6}
                        placeholder="Minimum 6 caractères"
                        className="form-control"
                        value={formData.mot_de_passe}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Rôle */}
                    <div className="col-md-6">
                      <label htmlFor="role" className="form-label fw-semibold text-dark">
                        <i className="bi bi-person-gear text-danger me-2"></i>Rôle
                      </label>
                      <select
                        id="role"
                        name="role"
                        className="form-select"
                        value={formData.role}
                        onChange={handleChange}
                      >
                        <option value="user">👤 Utilisateur</option>
                        <option value="admin">⚙️ Administrateur</option>
                      </select>
                      <div className="form-text">
                        Choisissez "Administrateur" uniquement pour les comptes admin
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
                            Inscription en cours...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-person-plus me-2"></i>
                            Créer mon compte
                          </>
                        )}
                      </button>
                    </div>

                    {/* Lien vers login */}
                    <div className="col-12 text-center">
                      <hr className="my-4" />
                      <p className="text-muted mb-0">
                        Déjà un compte ?{' '}
                        <Link to="/login" className="text-danger fw-semibold text-decoration-none">
                          <i className="bi bi-box-arrow-in-right me-1"></i>
                          Se connecter
                        </Link>
                      </p>
                    </div>
                  </div>
                </form>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
