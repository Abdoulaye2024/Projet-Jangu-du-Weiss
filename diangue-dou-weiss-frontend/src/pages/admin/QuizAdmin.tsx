import React, { useEffect, useState } from "react";
import { quizService, courseService } from "../../api/services";
import { Modal, Button, Form, Alert, Spinner, Card, Badge, Accordion, Row, Col } from "react-bootstrap";

interface Question {
  question: string;
  type: "choix_multiple" | "vrai_faux" | "texte_libre";
  options?: string[];
  reponse_correcte: string;
  points: number;
}

interface Quiz {
  id: number;
  titre: string;
  description?: string;
  cours_id: number;
  questions: Question[];
  created_at?: string;
  updated_at?: string;
  course?: {
    id: number;
    titre: string;
    description?: string;
  };
}

interface Course {
  id: number;
  titre: string;
  description?: string;
}

// Interfaces pour les réponses API
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

interface QuizApiResponse extends ApiResponse<Quiz[]> {}
interface CourseApiResponse extends ApiResponse<Course[]> {}

const QuizAdmin: React.FC = () => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [quizzesResponse, coursesResponse] = await Promise.all([
        quizService.getAll(),
        courseService.getAll(),
      ]);

      console.log("Réponse API quizzes:", quizzesResponse);
      console.log("Réponse API courses:", coursesResponse);

      // Extraction sécurisée des données avec vérification de type
      let quizzesData: Quiz[] = [];
      let coursesData: Course[] = [];

      // Pour les quizzes
      if (quizzesResponse.data && typeof quizzesResponse.data === 'object' && 'success' in quizzesResponse.data) {
        const apiResponse = quizzesResponse.data as QuizApiResponse;
        if (apiResponse.success && Array.isArray(apiResponse.data)) {
          quizzesData = apiResponse.data;
        }
      } else if (Array.isArray(quizzesResponse.data)) {
        quizzesData = quizzesResponse.data;
      }

      // Pour les courses
      if (coursesResponse.data && typeof coursesResponse.data === 'object' && 'success' in coursesResponse.data) {
        const apiResponse = coursesResponse.data as CourseApiResponse;
        if (apiResponse.success && Array.isArray(apiResponse.data)) {
          coursesData = apiResponse.data;
        }
      } else if (Array.isArray(coursesResponse.data)) {
        coursesData = coursesResponse.data;
      }

      setQuizzes(quizzesData);
      setCourses(coursesData);

    } catch (error: any) {
      console.error("Erreur chargement des données :", error);
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error ||
                          "Erreur de connexion au serveur";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleShowAdd = () => {
    setError(null);
    setSuccess(null);
    setSelectedQuiz(null);
    setQuestions([{
      question: "",
      type: "choix_multiple",
      reponse_correcte: "",
      points: 5,
      options: ["", ""]
    }]);
    setActiveQuestionIndex(0);
    setShowModal(true);
  };

  const handleShowEdit = (quiz: Quiz) => {
    setError(null);
    setSuccess(null);
    setSelectedQuiz(quiz);
    setQuestions(quiz.questions && quiz.questions.length > 0 ? quiz.questions : [{
      question: "",
      type: "choix_multiple",
      reponse_correcte: "",
      points: 5,
      options: ["", ""]
    }]);
    setActiveQuestionIndex(0);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedQuiz(null);
    setQuestions([]);
  };

  // ==================== GESTION DES QUESTIONS ====================

  const addQuestion = () => {
    const newQuestion: Question = {
      question: "",
      type: "choix_multiple",
      reponse_correcte: "",
      points: 5,
      options: ["", ""]
    };
    setQuestions([...questions, newQuestion]);
    setActiveQuestionIndex(questions.length);
  };

  const removeQuestion = (index: number) => {
    if (questions.length <= 1) {
      setError("Un quiz doit avoir au moins une question");
      return;
    }
    const newQuestions = questions.filter((_, i) => i !== index);
    setQuestions(newQuestions);
    setActiveQuestionIndex(Math.min(activeQuestionIndex, newQuestions.length - 1));
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const newQuestions = [...questions];
    newQuestions[index] = { ...newQuestions[index], [field]: value };
    
    // Réinitialisations basées sur le type
    if (field === 'type') {
      if (value === 'choix_multiple') {
        newQuestions[index].options = ["", ""];
        newQuestions[index].reponse_correcte = "";
      } else if (value === 'vrai_faux') {
        newQuestions[index].options = ["vrai", "faux"];
        newQuestions[index].reponse_correcte = "vrai";
      } else {
        newQuestions[index].options = undefined;
        newQuestions[index].reponse_correcte = "";
      }
    }
    
    setQuestions(newQuestions);
  };

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    const newQuestions = [...questions];
    if (newQuestions[questionIndex].options) {
      newQuestions[questionIndex].options![optionIndex] = value;
      
      // Si la réponse correcte était cette option et qu'elle change, la désélectionner
      if (newQuestions[questionIndex].reponse_correcte === newQuestions[questionIndex].options![optionIndex]) {
        newQuestions[questionIndex].reponse_correcte = value;
      }
      
      setQuestions(newQuestions);
    }
  };

  const addOption = (questionIndex: number) => {
    const newQuestions = [...questions];
    if (newQuestions[questionIndex].options) {
      newQuestions[questionIndex].options!.push("");
      setQuestions(newQuestions);
    }
  };

  const removeOption = (questionIndex: number, optionIndex: number) => {
    const newQuestions = [...questions];
    if (newQuestions[questionIndex].options && newQuestions[questionIndex].options!.length > 2) {
      const removedOption = newQuestions[questionIndex].options![optionIndex];
      
      // Si la réponse correcte était l'option supprimée, la réinitialiser
      if (newQuestions[questionIndex].reponse_correcte === removedOption) {
        newQuestions[questionIndex].reponse_correcte = "";
      }
      
      newQuestions[questionIndex].options!.splice(optionIndex, 1);
      setQuestions(newQuestions);
    }
  };

  const duplicateQuestion = (index: number) => {
    const questionToDuplicate = { ...questions[index] };
    const newQuestions = [...questions];
    newQuestions.splice(index + 1, 0, { ...questionToDuplicate });
    setQuestions(newQuestions);
    setActiveQuestionIndex(index + 1);
  };

  const moveQuestionUp = (index: number) => {
    if (index > 0) {
      const newQuestions = [...questions];
      [newQuestions[index - 1], newQuestions[index]] = [newQuestions[index], newQuestions[index - 1]];
      setQuestions(newQuestions);
      setActiveQuestionIndex(index - 1);
    }
  };

  const moveQuestionDown = (index: number) => {
    if (index < questions.length - 1) {
      const newQuestions = [...questions];
      [newQuestions[index], newQuestions[index + 1]] = [newQuestions[index + 1], newQuestions[index]];
      setQuestions(newQuestions);
      setActiveQuestionIndex(index + 1);
    }
  };

  // ==================== VALIDATION ET SOUMISSION ====================

  const validateQuestions = (): boolean => {
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      
      // Validation de la question
      if (!q.question.trim()) {
        setError(`La question ${i + 1} est vide`);
        setActiveQuestionIndex(i);
        return false;
      }
      
      // Validation des points
      if (q.points < 1 || q.points > 20) {
        setError(`Les points de la question ${i + 1} doivent être entre 1 et 20`);
        setActiveQuestionIndex(i);
        return false;
      }
      
      // Validation selon le type
      if (q.type === "choix_multiple") {
        // Vérifier que toutes les options sont remplies
        if (!q.options || q.options.length < 2) {
          setError(`La question ${i + 1} doit avoir au moins 2 options`);
          setActiveQuestionIndex(i);
          return false;
        }
        
        for (let j = 0; j < q.options.length; j++) {
          if (!q.options[j].trim()) {
            setError(`L'option ${j + 1} de la question ${i + 1} est vide`);
            setActiveQuestionIndex(i);
            return false;
          }
        }
        
        // Vérifier les doublons d'options
        const uniqueOptions = new Set(q.options.map(opt => opt.trim().toLowerCase()));
        if (uniqueOptions.size !== q.options.length) {
          setError(`La question ${i + 1} a des options en double`);
          setActiveQuestionIndex(i);
          return false;
        }
        
        // Vérifier la réponse correcte
        if (!q.reponse_correcte.trim()) {
          setError(`Veuillez sélectionner une réponse correcte pour la question ${i + 1}`);
          setActiveQuestionIndex(i);
          return false;
        }
        
      } else if (q.type === "vrai_faux") {
        if (!q.reponse_correcte.trim()) {
          setError(`Veuillez sélectionner une réponse correcte pour la question ${i + 1}`);
          setActiveQuestionIndex(i);
          return false;
        }
      } else if (q.type === "texte_libre") {
        if (!q.reponse_correcte.trim()) {
          setError(`Veuillez saisir la réponse correcte pour la question ${i + 1}`);
          setActiveQuestionIndex(i);
          return false;
        }
      }
    }
    return true;
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce quiz ? Cette action est irréversible.")) return;

    try {
      await quizService.delete(id);
      setSuccess("Quiz supprimé avec succès !");
      await fetchData();
    } catch (error: any) {
      console.error("Erreur suppression :", error);
      const errorMessage = error.response?.data?.message || 
                          "Erreur lors de la suppression du quiz";
      setError(errorMessage);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    const formData = new FormData(e.target as HTMLFormElement);
    const titre = formData.get("titre") as string;
    const description = formData.get("description") as string;
    const cours_id = formData.get("cours_id") as string;

    // Validation de base
    if (!titre.trim()) {
      setError("Le titre du quiz est obligatoire");
      setSubmitting(false);
      return;
    }

    if (!cours_id) {
      setError("Veuillez sélectionner un cours associé");
      setSubmitting(false);
      return;
    }

    // Validation des questions
    if (!validateQuestions()) {
      setSubmitting(false);
      return;
    }

    const quizData = {
      titre: titre.trim(),
      description: description.trim() || null,
      cours_id: parseInt(cours_id),
      questions: questions
    };

    try {
      let response;
      
      if (selectedQuiz) {
        response = await quizService.update(selectedQuiz.id, quizData);
      } else {
        response = await quizService.create(quizData);
      }

      // Vérification de la réponse avec gestion de type sécurisée
      if (response.data && typeof response.data === 'object' && 'success' in response.data) {
        const apiResponse = response.data as ApiResponse<Quiz>;
        if (apiResponse.success) {
          setSuccess(selectedQuiz ? "Quiz modifié avec succès !" : "Quiz créé avec succès !");
          setShowModal(false);
          await fetchData();
        } else {
          throw new Error(apiResponse.message || "Erreur lors de l'opération");
        }
      } else {
        // Si la réponse n'a pas la structure attendue, considérer comme succès
        setSuccess(selectedQuiz ? "Quiz modifié avec succès !" : "Quiz créé avec succès !");
        setShowModal(false);
        await fetchData();
      }
    } catch (error: any) {
      console.error("Erreur enregistrement :", error);
      
      let errorMessage = "Erreur lors de l'enregistrement du quiz";
      
      if (error.response?.data?.errors) {
        const errors = error.response.data.errors;
        errorMessage = Object.values(errors).flat().join(', ');
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setError(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  // ==================== FONCTIONS UTILITAIRES ====================

  const getCourseName = (courseId: number) => {
    const course = courses.find((c) => c.id === courseId);
    return course ? course.titre : `Cours #${courseId}`;
  };

  const getTotalPoints = (quiz: Quiz) => {
    return quiz.questions?.reduce((total, question) => total + question.points, 0) || 0;
  };

  const getTotalQuizPoints = () => {
    return questions.reduce((total, question) => total + question.points, 0);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getQuestionTypeLabel = (type: string): string => {
    const types: { [key: string]: string } = {
      choix_multiple: "Choix multiple",
      vrai_faux: "Vrai/Faux",
      texte_libre: "Texte libre"
    };
    return types[type] || type;
  };

  const getQuestionTypeColor = (type: string): string => {
    const colors: { [key: string]: string } = {
      choix_multiple: "primary",
      vrai_faux: "success",
      texte_libre: "warning"
    };
    return colors[type] || "secondary";
  };

  const isQuestionValid = (question: Question, index: number): boolean => {
    if (!question.question.trim()) return false;
    if (question.points < 1 || question.points > 20) return false;
    
    if (question.type === "choix_multiple") {
      if (!question.options || question.options.some(opt => !opt.trim()) || !question.reponse_correcte.trim()) {
        return false;
      }
    } else {
      if (!question.reponse_correcte.trim()) {
        return false;
      }
    }
    
    return true;
  };

  return (
    <div className="min-vh-100 p-4" style={{
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      minHeight: "100vh"
    }}>
      <div className="container">
        {/* En-tête */}
        <Card className="shadow-lg mb-4 border-0">
          <Card.Body className="p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h1 className="h2 fw-bold text-primary mb-1">
                  <i className="bi bi-puzzle me-3"></i>
                  Gestion des Quiz
                </h1>
                <p className="text-muted mb-0">
                  Créez et gérez les quiz associés à vos cours
                </p>
              </div>
              <Button
                variant="primary"
                size="lg"
                className="fw-bold d-flex align-items-center px-4 py-2"
                onClick={handleShowAdd}
                disabled={loading}
                style={{
                  background: "linear-gradient(45deg, #667eea, #764ba2)",
                  border: "none",
                  borderRadius: "12px",
                  boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)"
                }}
              >
                <i className="bi bi-plus-circle me-2"></i>
                Nouveau Quiz
              </Button>
            </div>

            {/* Statistiques */}
            <div className="row g-3">
              <div className="col-md-3">
                <Card className="border-0 bg-primary bg-opacity-10">
                  <Card.Body className="py-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="card-title text-primary mb-1">Total Quiz</h6>
                        <h4 className="fw-bold text-dark">{quizzes.length}</h4>
                      </div>
                      <i className="bi bi-puzzle text-primary fs-3"></i>
                    </div>
                  </Card.Body>
                </Card>
              </div>
              <div className="col-md-3">
                <Card className="border-0 bg-success bg-opacity-10">
                  <Card.Body className="py-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="card-title text-success mb-1">Total Cours</h6>
                        <h4 className="fw-bold text-dark">{courses.length}</h4>
                      </div>
                      <i className="bi bi-book text-success fs-3"></i>
                    </div>
                  </Card.Body>
                </Card>
              </div>
              <div className="col-md-3">
                <Card className="border-0 bg-warning bg-opacity-10">
                  <Card.Body className="py-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="card-title text-warning mb-1">Questions Total</h6>
                        <h4 className="fw-bold text-dark">
                          {quizzes.reduce((total, quiz) => total + (quiz.questions?.length || 0), 0)}
                        </h4>
                      </div>
                      <i className="bi bi-question-circle text-warning fs-3"></i>
                    </div>
                  </Card.Body>
                </Card>
              </div>
              <div className="col-md-3">
                <Card className="border-0 bg-info bg-opacity-10">
                  <Card.Body className="py-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="card-title text-info mb-1">Points Total</h6>
                        <h4 className="fw-bold text-dark">
                          {quizzes.reduce((total, quiz) => total + getTotalPoints(quiz), 0)}
                        </h4>
                      </div>
                      <i className="bi bi-star text-info fs-3"></i>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </div>
          </Card.Body>
        </Card>

        {/* Messages d'alerte */}
        {error && (
          <Alert variant="danger" dismissible onClose={() => setError(null)} className="shadow-sm">
            <div className="d-flex align-items-center">
              <i className="bi bi-exclamation-triangle-fill me-2 fs-5"></i>
              <div>
                <h6 className="alert-heading mb-1">Erreur</h6>
                <p className="mb-0">{error}</p>
              </div>
            </div>
          </Alert>
        )}

        {success && (
          <Alert variant="success" dismissible onClose={() => setSuccess(null)} className="shadow-sm">
            <div className="d-flex align-items-center">
              <i className="bi bi-check-circle-fill me-2 fs-5"></i>
              <div>
                <h6 className="alert-heading mb-1">Succès</h6>
                <p className="mb-0">{success}</p>
              </div>
            </div>
          </Alert>
        )}

        {/* Contenu principal */}
        <Card className="shadow-lg border-0">
          <Card.Header className="bg-white py-3 border-bottom">
            <h5 className="mb-0 text-dark">
              <i className="bi bi-list-ul me-2 text-primary"></i>
              Liste des Quiz
            </h5>
          </Card.Header>
          <Card.Body className="p-0">
            {loading ? (
              <div className="text-center py-5">
                <Spinner animation="border" variant="primary" className="mb-3" />
                <p className="text-muted">Chargement des quiz...</p>
              </div>
            ) : quizzes.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="ps-4">Quiz</th>
                      <th>Cours</th>
                      <th>Questions</th>
                      <th>Points Total</th>
                      <th>Création</th>
                      <th className="text-end pe-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quizzes.map((quiz) => (
                      <tr key={quiz.id} className="border-bottom">
                        <td className="ps-4">
                          <div>
                            <h6 className="mb-1 text-dark fw-semibold">{quiz.titre}</h6>
                            {quiz.description && (
                              <p className="text-muted small mb-0">
                                {quiz.description.length > 80 
                                  ? `${quiz.description.substring(0, 80)}...` 
                                  : quiz.description
                                }
                              </p>
                            )}
                          </div>
                        </td>
                        <td>
                          <Badge bg="info" className="fs-6 px-3 py-2">
                            {quiz.course?.titre || getCourseName(quiz.cours_id)}
                          </Badge>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <span className="badge bg-secondary me-2">
                              {quiz.questions?.length || 0}
                            </span>
                            <small className="text-muted">
                              question{quiz.questions?.length !== 1 ? 's' : ''}
                            </small>
                          </div>
                        </td>
                        <td>
                          <Badge bg="success" className="fs-6">
                            {getTotalPoints(quiz)} pts
                          </Badge>
                        </td>
                        <td>
                          <small className="text-muted">
                            {quiz.created_at ? formatDate(quiz.created_at) : "N/A"}
                          </small>
                        </td>
                        <td className="text-end pe-4">
                          <div className="d-flex justify-content-end gap-2">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              onClick={() => handleShowEdit(quiz)}
                              title="Modifier le quiz"
                            >
                              <i className="bi bi-pencil"></i>
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleDelete(quiz.id)}
                              title="Supprimer le quiz"
                            >
                              <i className="bi bi-trash"></i>
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-5">
                <i className="bi bi-inbox display-1 text-muted mb-3"></i>
                <h5 className="text-muted">Aucun quiz disponible</h5>
                <p className="text-muted mb-4">Commencez par créer votre premier quiz</p>
                <Button variant="primary" onClick={handleShowAdd}>
                  <i className="bi bi-plus-circle me-2"></i>
                  Créer un quiz
                </Button>
              </div>
            )}
          </Card.Body>
        </Card>

        {/* Modal de création/édition */}
        <Modal show={showModal} onHide={handleCloseModal} centered size="xl" backdrop="static">
          <Modal.Header 
            closeButton 
            className="border-0 pb-0"
            style={{
              background: "linear-gradient(45deg, #667eea, #764ba2)",
              color: "white"
            }}
          >
            <Modal.Title className="w-100">
              <div className="d-flex align-items-center">
                <i className={`bi ${selectedQuiz ? 'bi-pencil' : 'bi-plus-circle'} me-2 fs-4`}></i>
                <div>
                  <h5 className="mb-0">
                    {selectedQuiz ? 'Modifier le Quiz' : 'Nouveau Quiz'}
                  </h5>
                  <small>
                    {selectedQuiz ? 'Modifiez les informations du quiz' : 'Remplissez les informations pour créer un nouveau quiz'}
                  </small>
                </div>
              </div>
            </Modal.Title>
          </Modal.Header>
          
          <Form onSubmit={handleSubmit}>
            <Modal.Body className="pt-4" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
              <Row>
                <Col md={6}>
                  <Card className="border-0 shadow-sm mb-4">
                    <Card.Header className="bg-light">
                      <h6 className="mb-0">Informations du quiz</h6>
                    </Card.Header>
                    <Card.Body>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">
                          Titre du Quiz <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Control 
                          name="titre" 
                          required 
                          placeholder="Ex: Évaluation des connaissances en Laravel"
                          defaultValue={selectedQuiz?.titre || ''}
                          maxLength={255}
                          className="py-2"
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Description</Form.Label>
                        <Form.Control 
                          as="textarea" 
                          name="description" 
                          rows={3} 
                          placeholder="Décrivez l'objectif et le contenu de ce quiz (optionnel)"
                          defaultValue={selectedQuiz?.description || ''}
                          className="py-2"
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">
                          Cours associé <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Select 
                          name="cours_id" 
                          required
                          defaultValue={selectedQuiz?.cours_id || ''}
                          className="py-2"
                        >
                          <option value="">-- Sélectionnez un cours --</option>
                          {courses.map((course) => (
                            <option key={course.id} value={course.id}>
                              {course.titre}
                            </option>
                          ))}
                        </Form.Select>
                        {courses.length === 0 && (
                          <Form.Text className="text-danger">
                            <i className="bi bi-exclamation-triangle me-1"></i>
                            Aucun cours disponible. Créez d'abord un cours.
                          </Form.Text>
                        )}
                      </Form.Group>
                    </Card.Body>
                  </Card>

                  {/* Résumé du quiz */}
                  <Card className="border-0 shadow-sm">
                    <Card.Header className="bg-light">
                      <h6 className="mb-0">Résumé du quiz</h6>
                    </Card.Header>
                    <Card.Body>
                      <div className="row text-center">
                        <div className="col-6">
                          <h4 className="text-primary">{questions.length}</h4>
                          <small className="text-muted">Questions</small>
                        </div>
                        <div className="col-6">
                          <h4 className="text-success">{getTotalQuizPoints()}</h4>
                          <small className="text-muted">Points total</small>
                        </div>
                      </div>
                      <div className="mt-3">
                        <small className="text-muted">
                          <i className="bi bi-info-circle me-1"></i>
                          {questions.filter(q => isQuestionValid(q, 0)).length} sur {questions.length} questions sont valides
                        </small>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>

                <Col md={6}>
                  <Card className="border-0 shadow-sm">
                    <Card.Header className="bg-light d-flex justify-content-between align-items-center">
                      <h6 className="mb-0">
                        Questions ({questions.length})
                        <Badge bg="success" className="ms-2">
                          {getTotalQuizPoints()} pts
                        </Badge>
                      </h6>
                      <div>
                        <Button 
                          variant="outline-primary" 
                          size="sm" 
                          onClick={addQuestion}
                          className="me-2"
                        >
                          <i className="bi bi-plus-circle me-1"></i>
                          Ajouter
                        </Button>
                      </div>
                    </Card.Header>
                    <Card.Body>
                      {questions.length === 0 ? (
                        <div className="text-center py-4 text-muted">
                          <i className="bi bi-question-circle display-4"></i>
                          <p className="mt-2">Aucune question ajoutée</p>
                          <Button variant="outline-primary" onClick={addQuestion}>
                            Ajouter la première question
                          </Button>
                        </div>
                      ) : (
                        <Accordion activeKey={activeQuestionIndex.toString()} onSelect={(e) => setActiveQuestionIndex(Number(e))}>
                          {questions.map((question, index) => (
                            <Accordion.Item key={index} eventKey={index.toString()}>
                              <Accordion.Header>
                                <div className="d-flex justify-content-between align-items-center w-100 me-3">
                                  <div className="d-flex align-items-center">
                                    <span className="fw-semibold">
                                      Question {index + 1}
                                      {question.question && (
                                        <span className="text-muted ms-2">
                                          - {question.question.length > 25 ? `${question.question.substring(0, 25)}...` : question.question}
                                        </span>
                                      )}
                                    </span>
                                    {!isQuestionValid(question, index) && (
                                      <i className="bi bi-exclamation-triangle text-warning ms-2" title="Question incomplète"></i>
                                    )}
                                  </div>
                                  <div className="d-flex align-items-center">
                                    <Badge bg={getQuestionTypeColor(question.type)} className="me-2">
                                      {getQuestionTypeLabel(question.type)}
                                    </Badge>
                                    <Badge bg="secondary">
                                      {question.points} pt{question.points > 1 ? 's' : ''}
                                    </Badge>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                  <h6 className="mb-0">Détails de la question</h6>
                                  <div>
                                    <Button
                                      variant="outline-secondary"
                                      size="sm"
                                      onClick={() => moveQuestionUp(index)}
                                      disabled={index === 0}
                                      className="me-1"
                                      title="Déplacer vers le haut"
                                    >
                                      <i className="bi bi-arrow-up"></i>
                                    </Button>
                                    <Button
                                      variant="outline-secondary"
                                      size="sm"
                                      onClick={() => moveQuestionDown(index)}
                                      disabled={index === questions.length - 1}
                                      className="me-1"
                                      title="Déplacer vers le bas"
                                    >
                                      <i className="bi bi-arrow-down"></i>
                                    </Button>
                                    <Button
                                      variant="outline-info"
                                      size="sm"
                                      onClick={() => duplicateQuestion(index)}
                                      className="me-1"
                                      title="Dupliquer la question"
                                    >
                                      <i className="bi bi-copy"></i>
                                    </Button>
                                    <Button
                                      variant="outline-danger"
                                      size="sm"
                                      onClick={() => removeQuestion(index)}
                                      disabled={questions.length === 1}
                                      title="Supprimer la question"
                                    >
                                      <i className="bi bi-trash"></i>
                                    </Button>
                                  </div>
                                </div>

                                <Form.Group className="mb-3">
                                  <Form.Label>
                                    Question <span className="text-danger">*</span>
                                    {!question.question.trim() && (
                                      <small className="text-danger ms-2">
                                        <i className="bi bi-exclamation-circle"></i> Requis
                                      </small>
                                    )}
                                  </Form.Label>
                                  <Form.Control
                                    type="text"
                                    value={question.question}
                                    onChange={(e) => updateQuestion(index, 'question', e.target.value)}
                                    placeholder="Entrez la question"
                                    required
                                    className={!question.question.trim() ? 'border-danger' : ''}
                                  />
                                </Form.Group>

                                <Row>
                                  <Col md={6}>
                                    <Form.Group className="mb-3">
                                      <Form.Label>Type <span className="text-danger">*</span></Form.Label>
                                      <Form.Select
                                        value={question.type}
                                        onChange={(e) => updateQuestion(index, 'type', e.target.value)}
                                      >
                                        <option value="choix_multiple">Choix multiple</option>
                                        <option value="vrai_faux">Vrai/Faux</option>
                                        <option value="texte_libre">Texte libre</option>
                                      </Form.Select>
                                    </Form.Group>
                                  </Col>
                                  <Col md={6}>
                                    <Form.Group className="mb-3">
                                      <Form.Label>
                                        Points <span className="text-danger">*</span>
                                        {(question.points < 1 || question.points > 20) && (
                                          <small className="text-danger ms-2">
                                            <i className="bi bi-exclamation-circle"></i> 1-20
                                          </small>
                                        )}
                                      </Form.Label>
                                      <Form.Control
                                        type="number"
                                        min="1"
                                        max="20"
                                        value={question.points}
                                        onChange={(e) => updateQuestion(index, 'points', parseInt(e.target.value) || 1)}
                                        required
                                        className={(question.points < 1 || question.points > 20) ? 'border-danger' : ''}
                                      />
                                    </Form.Group>
                                  </Col>
                                </Row>

                                {/* Options pour choix multiple */}
                                {question.type === 'choix_multiple' && (
                                  <Form.Group className="mb-3">
                                    <Form.Label>
                                      Options <span className="text-danger">*</span>
                                      {(!question.options || question.options.some(opt => !opt.trim())) && (
                                        <small className="text-danger ms-2">
                                          <i className="bi bi-exclamation-circle"></i> Toutes les options doivent être remplies
                                        </small>
                                      )}
                                    </Form.Label>
                                    {question.options?.map((option, optIndex) => (
                                      <div key={optIndex} className="d-flex align-items-center mb-2">
                                        <Form.Check
                                          type="radio"
                                            name={`correct-${index}`}
                                            value={option}
                                            checked={question.reponse_correcte === option}
                                            onChange={() => updateQuestion(index, 'reponse_correcte', option)}
                                            className="me-2"
                                            disabled={!option.trim()}
                                        />
                                        <Form.Control
                                          type="text"
                                          value={option}
                                          onChange={(e) => updateOption(index, optIndex, e.target.value)}
                                          placeholder={`Option ${optIndex + 1}`}
                                          required
                                          className={!option.trim() ? 'border-danger' : ''}
                                        />
                                        <Button
                                          variant="outline-danger"
                                          size="sm"
                                          className="ms-2"
                                          onClick={() => removeOption(index, optIndex)}
                                          disabled={question.options!.length <= 2}
                                          title="Supprimer cette option"
                                        >
                                          <i className="bi bi-dash"></i>
                                        </Button>
                                      </div>
                                    ))}
                                    <div className="d-flex justify-content-between align-items-center mt-2">
                                      <Button
                                        variant="outline-primary"
                                        size="sm"
                                        onClick={() => addOption(index)}
                                      >
                                        <i className="bi bi-plus me-1"></i>
                                        Ajouter une option
                                      </Button>
                                      {!question.reponse_correcte.trim() && (
                                        <small className="text-danger">
                                          <i className="bi bi-exclamation-circle me-1"></i>
                                          Sélectionnez une réponse correcte
                                        </small>
                                      )}
                                    </div>
                                  </Form.Group>
                                )}

                                {/* Options pour vrai/faux */}
                                {question.type === 'vrai_faux' && (
                                  <Form.Group className="mb-3">
                                    <Form.Label>
                                      Réponse correcte <span className="text-danger">*</span>
                                      {!question.reponse_correcte.trim() && (
                                        <small className="text-danger ms-2">
                                          <i className="bi bi-exclamation-circle"></i> Requis
                                        </small>
                                      )}
                                    </Form.Label>
                                    <div>
                                      <Form.Check
                                        type="radio"
                                        label="Vrai"
                                        name={`vf-${index}`}
                                        value="vrai"
                                        checked={question.reponse_correcte === "vrai"}
                                        onChange={(e) => updateQuestion(index, 'reponse_correcte', e.target.value)}
                                        className="mb-2 p-2 border rounded"
                                      />
                                      <Form.Check
                                        type="radio"
                                        label="Faux"
                                        name={`vf-${index}`}
                                        value="faux"
                                        checked={question.reponse_correcte === "faux"}
                                        onChange={(e) => updateQuestion(index, 'reponse_correcte', e.target.value)}
                                        className="p-2 border rounded"
                                      />
                                    </div>
                                  </Form.Group>
                                )}

                                {/* Option pour texte libre */}
                                {question.type === 'texte_libre' && (
                                  <Form.Group className="mb-3">
                                    <Form.Label>
                                      Réponse correcte <span className="text-danger">*</span>
                                      {!question.reponse_correcte.trim() && (
                                        <small className="text-danger ms-2">
                                          <i className="bi bi-exclamation-circle"></i> Requis
                                        </small>
                                      )}
                                    </Form.Label>
                                    <Form.Control
                                      type="text"
                                      value={question.reponse_correcte}
                                      onChange={(e) => updateQuestion(index, 'reponse_correcte', e.target.value)}
                                      placeholder="Entrez la réponse attendue"
                                      required
                                      className={!question.reponse_correcte.trim() ? 'border-danger' : ''}
                                    />
                                    <Form.Text className="text-muted">
                                      L'étudiant devra saisir exactement cette réponse pour obtenir les points.
                                    </Form.Text>
                                  </Form.Group>
                                )}
                              </Accordion.Body>
                            </Accordion.Item>
                          ))}
                        </Accordion>
                      )}
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Modal.Body>
            
            <Modal.Footer className="border-0 pt-0">
              <div className="d-flex justify-content-between w-100 align-items-center">
                <div>
                  <small className="text-muted">
                    {questions.filter(q => isQuestionValid(q, 0)).length}/{questions.length} questions valides • 
                    Total: {getTotalQuizPoints()} points
                  </small>
                </div>
                <div>
                  <Button 
                    variant="outline-secondary" 
                    onClick={handleCloseModal}
                    disabled={submitting}
                    className="me-2"
                  >
                    Annuler
                  </Button>
                  <Button
                    type="submit"
                    disabled={submitting || courses.length === 0 || questions.length === 0 || questions.filter(q => isQuestionValid(q, 0)).length !== questions.length}
                    style={{
                      background: "linear-gradient(45deg, #667eea, #764ba2)",
                      border: "none",
                    }}
                  >
                    {submitting ? (
                      <>
                        <Spinner animation="border" size="sm" className="me-2" />
                        {selectedQuiz ? 'Modification...' : 'Création...'}
                      </>
                    ) : (
                      <>
                        <i className={`bi ${selectedQuiz ? 'bi-check' : 'bi-plus-circle'} me-2`}></i>
                        {selectedQuiz ? 'Modifier le Quiz' : 'Créer le Quiz'}
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </Modal.Footer>
          </Form>
        </Modal>
      </div>
    </div>
  );
};

export default QuizAdmin;