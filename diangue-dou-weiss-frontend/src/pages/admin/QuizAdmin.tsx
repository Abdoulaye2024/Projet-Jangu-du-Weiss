// src/pages/admin/QuizAdmin.tsx
import React, { useState, useEffect } from 'react';

interface Question {
  id: number;
  question: string;
  type: 'choix_multiple' | 'vrai_faux' | 'texte_libre';
  options?: string[];
  reponseCorrecte: string | string[];
  points: number;
  difficulte: 'facile' | 'moyen' | 'difficile';
}

interface Quiz {
  id: number;
  titre: string;
  description: string;
  coursAssocie: string;
  questions: Question[];
  dateCreation: string;
  estActif: boolean;
  duree: number; // en minutes
}

const QuizAdmin: React.FC = () => {
  const [quiz, setQuiz] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [quizSelectionne, setQuizSelectionne] = useState<Quiz | null>(null);

  useEffect(() => {
    chargerQuiz();
  }, []);

  const chargerQuiz = async (): Promise<void> => {
    try {
      setLoading(true);
      // Simulation de données
      const donneesQuiz: Quiz[] = [
        {
          id: 1,
          titre: 'Quiz HTML Basique',
          description: 'Testez vos connaissances en HTML',
          coursAssocie: 'Introduction au HTML',
          questions: [
            {
              id: 1,
              question: 'Que signifie HTML?',
              type: 'choix_multiple',
              options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language'],
              reponseCorrecte: 'Hyper Text Markup Language',
              points: 10,
              difficulte: 'facile'
            }
          ],
          dateCreation: '2024-01-10',
          estActif: true,
          duree: 30
        },
        {
          id: 2,
          titre: 'Quiz CSS Avancé',
          description: 'Questions avancées sur CSS',
          coursAssocie: 'CSS Avancé',
          questions: [
            {
              id: 1,
              question: 'Flexbox est-il une méthode de mise en page?',
              type: 'vrai_faux',
              reponseCorrecte: 'true',
              points: 5,
              difficulte: 'facile'
            }
          ],
          dateCreation: '2024-01-12',
          estActif: true,
          duree: 45
        },
        {
          id: 3,
          titre: 'Quiz JavaScript',
          description: 'Concepts fondamentaux de JavaScript',
          coursAssocie: 'JavaScript Moderne',
          questions: [],
          dateCreation: '2024-01-08',
          estActif: false,
          duree: 60
        }
      ];
      setQuiz(donneesQuiz);
    } catch (err) {
      setError('Erreur lors du chargement des quiz');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getDifficulteBadge = (difficulte: Question['difficulte']): string => {
    switch (difficulte) {
      case 'facile':
        return 'bg-success';
      case 'moyen':
        return 'bg-warning';
      case 'difficile':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  };

  const getTypeQuestion = (type: Question['type']): string => {
    switch (type) {
      case 'choix_multiple':
        return 'Choix multiple';
      case 'vrai_faux':
        return 'Vrai/Faux';
      case 'texte_libre':
        return 'Texte libre';
      default:
        return type;
    }
  };

  const toggleStatutQuiz = (id: number): void => {
    setQuiz(quiz.map(q => 
      q.id === id ? { ...q, estActif: !q.estActif } : q
    ));
  };

  const ouvrirModalDetails = (q: Quiz): void => {
    setQuizSelectionne(q);
    setShowModal(true);
  };

  const fermerModal = (): void => {
    setShowModal(false);
    setQuizSelectionne(null);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3">Gestion des Quiz</h1>
        <button className="btn btn-primary">
          <i className="bi bi-plus-circle me-2"></i>
          Créer un Quiz
        </button>
      </div>

      {/* Cartes de statistiques */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h4 className="mb-0">{quiz.length}</h4>
                  <small>Total Quiz</small>
                </div>
                <i className="bi bi-question-circle display-6 opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-success text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h4 className="mb-0">{quiz.filter(q => q.estActif).length}</h4>
                  <small>Quiz Actifs</small>
                </div>
                <i className="bi bi-check-circle display-6 opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h4 className="mb-0">
                    {quiz.reduce((total, q) => total + q.questions.length, 0)}
                  </h4>
                  <small>Questions Total</small>
                </div>
                <i className="bi bi-list-task display-6 opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-warning text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h4 className="mb-0">
                    {quiz.filter(q => !q.estActif).length}
                  </h4>
                  <small>Quiz Inactifs</small>
                </div>
                <i className="bi bi-pause-circle display-6 opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tableau des quiz */}
      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead>
                <tr>
                  <th>Titre</th>
                  <th>Cours Associé</th>
                  <th>Questions</th>
                  <th>Durée</th>
                  <th>Date Création</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {quiz.map((q) => (
                  <tr key={q.id}>
                    <td>
                      <div>
                        <strong>{q.titre}</strong>
                        <br />
                        <small className="text-muted">{q.description}</small>
                      </div>
                    </td>
                    <td>{q.coursAssocie}</td>
                    <td>
                      <span className="badge bg-secondary">
                        {q.questions.length} questions
                      </span>
                    </td>
                    <td>{q.duree} min</td>
                    <td>
                      {new Date(q.dateCreation).toLocaleDateString('fr-FR')}
                    </td>
                    <td>
                      <span className={`badge ${q.estActif ? 'bg-success' : 'bg-secondary'}`}>
                        {q.estActif ? 'Actif' : 'Inactif'}
                      </span>
                    </td>
                    <td>
                      <div className="btn-group">
                        <button 
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => ouvrirModalDetails(q)}
                        >
                          <i className="bi bi-eye"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-warning">
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button 
                          className={`btn btn-sm ${q.estActif ? 'btn-outline-warning' : 'btn-outline-success'}`}
                          onClick={() => toggleStatutQuiz(q.id)}
                        >
                          <i className={`bi ${q.estActif ? 'bi-pause' : 'bi-play'}`}></i>
                        </button>
                        <button className="btn btn-sm btn-outline-danger">
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {quiz.length === 0 && (
            <div className="text-center py-4">
              <i className="bi bi-question-circle display-4 text-muted"></i>
              <p className="text-muted mt-3">Aucun quiz créé</p>
              <button className="btn btn-primary mt-2">
                <i className="bi bi-plus-circle me-2"></i>
                Créer votre premier quiz
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal de détails du quiz */}
      {showModal && quizSelectionne && (
        <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{quizSelectionne.titre}</h5>
                <button type="button" className="btn-close" onClick={fermerModal}></button>
              </div>
              <div className="modal-body">
                <p><strong>Description:</strong> {quizSelectionne.description}</p>
                <p><strong>Cours associé:</strong> {quizSelectionne.coursAssocie}</p>
                <p><strong>Durée:</strong> {quizSelectionne.duree} minutes</p>
                <p><strong>Date de création:</strong> {new Date(quizSelectionne.dateCreation).toLocaleDateString('fr-FR')}</p>
                
                <h6 className="mt-4">Questions ({quizSelectionne.questions.length}):</h6>
                {quizSelectionne.questions.length > 0 ? (
                  <div className="list-group mt-2">
                    {quizSelectionne.questions.map((question, index) => (
                      <div key={question.id} className="list-group-item">
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <strong>Question {index + 1}:</strong> {question.question}
                            <br />
                            <small className="text-muted">
                              Type: {getTypeQuestion(question.type)} | 
                              Points: {question.points} | 
                              Difficulté: <span className={`badge ${getDifficulteBadge(question.difficulte)}`}>
                                {question.difficulte}
                              </span>
                            </small>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted">Aucune question dans ce quiz</p>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={fermerModal}>
                  Fermer
                </button>
                <button type="button" className="btn btn-primary">
                  Modifier le Quiz
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizAdmin;