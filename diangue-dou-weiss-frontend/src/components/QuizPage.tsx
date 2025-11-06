
// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { quizService } from "../api/services";
// import { Card, Button, Form, Alert, Spinner, ProgressBar, Badge } from "react-bootstrap";

// interface Question {
//   question: string;
//   type: "choix_multiple" | "vrai_faux" | "texte_libre";
//   options?: string[];
//   reponse_correcte: string;
//   points: number;
// }

// interface Quiz {
//   id?: number;
//   titre: string;
//   description?: string;
//   cours_id: number;
//   questions: Question[];
//   created_at?: string;
//   updated_at?: string;
//   course?: {
//     id: number;
//     titre: string;
//   };
// }

// interface UserAnswer {
//   questionIndex: number;
//   answer: string;
// }

// const QuizPage: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();
//   const [quiz, setQuiz] = useState<Quiz | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
//   const [showResults, setShowResults] = useState(false);
//   const [score, setScore] = useState(0);
//   const [submitting, setSubmitting] = useState(false);

//   useEffect(() => {
//     if (id) {
//       fetchQuiz();
//     } else {
//       setError("ID du quiz non spécifié dans l'URL");
//       setLoading(false);
//     }
//   }, [id]);

//   const fetchQuiz = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       console.log("ID du quiz à charger:", id);

//       // Utilisation directe de l'ID depuis useParams
//       const response = await quizService.getById(id!);

//       console.log("Réponse complète de l'API:", response);
//       console.log("Données de la réponse:", response.data);

//       // Gestion flexible de la réponse API
//       let quizData: Quiz | null = null;

//       if (response.data) {
//         // Cas 1: Réponse directe avec le quiz (sans wrapper success/data)
//         if (typeof response.data === 'object' && 'titre' in response.data) {
//           quizData = response.data as Quiz;
//         }
//         // Cas 2: Réponse avec structure { success: true, data: {...} }
//         else if (typeof response.data === 'object' && 'success' in response.data) {
//           const apiResponse = response.data as any;
//           if (apiResponse.success && apiResponse.data) {
//             quizData = apiResponse.data as Quiz;
//           } else {
//             throw new Error(apiResponse.message || "Erreur lors du chargement du quiz");
//           }
//         }
//         // Cas 3: Réponse avec data direct
//         else if (typeof response.data === 'object' && 'data' in response.data) {
//           quizData = (response.data as any).data as Quiz;
//         }
//       }

//       if (!quizData) {
//         throw new Error("Format de réponse non reconnu");
//       }

//       // Validation des questions
//       if (!quizData.questions || !Array.isArray(quizData.questions) || quizData.questions.length === 0) {
//         throw new Error("Ce quiz ne contient aucune question");
//       }

//       setQuiz(quizData);
      
//     } catch (error: any) {
//       console.error("Erreur détaillée du chargement du quiz :", error);
      
//       let errorMessage = "Erreur lors du chargement du quiz";
      
//       if (error.response?.data?.message) {
//         errorMessage = error.response.data.message;
//       } else if (error.response?.data?.error) {
//         errorMessage = error.response.data.error;
//       } else if (error.message) {
//         errorMessage = error.message;
//       }
      
//       setError(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAnswerChange = (answer: string) => {
//     const newAnswers = [...userAnswers];
//     const existingAnswerIndex = newAnswers.findIndex(a => a.questionIndex === currentQuestionIndex);
    
//     if (existingAnswerIndex >= 0) {
//       newAnswers[existingAnswerIndex].answer = answer;
//     } else {
//       newAnswers.push({ questionIndex: currentQuestionIndex, answer });
//     }
    
//     setUserAnswers(newAnswers);
//   };

//   const getCurrentAnswer = (): string => {
//     const answer = userAnswers.find(a => a.questionIndex === currentQuestionIndex);
//     return answer ? answer.answer : "";
//   };

//   const nextQuestion = () => {
//     if (quiz && currentQuestionIndex < quiz.questions.length - 1) {
//       setCurrentQuestionIndex(currentQuestionIndex + 1);
//     }
//   };

//   const prevQuestion = () => {
//     if (currentQuestionIndex > 0) {
//       setCurrentQuestionIndex(currentQuestionIndex - 1);
//     }
//   };

//   const submitQuiz = () => {
//     if (!quiz) return;

//     let totalScore = 0;
//     let maxScore = 0;

//     quiz.questions.forEach((question, index) => {
//       maxScore += question.points;
//       const userAnswer = userAnswers.find(a => a.questionIndex === index);
      
//       if (userAnswer && userAnswer.answer === question.reponse_correcte) {
//         totalScore += question.points;
//       }
//     });

//     setScore(totalScore);
//     setShowResults(true);
//   };

//   const calculateProgress = (): number => {
//     if (!quiz) return 0;
//     return ((currentQuestionIndex + 1) / quiz.questions.length) * 100;
//   };

//   const getQuestionStatus = (index: number): string => {
//     if (userAnswers.find(a => a.questionIndex === index)) {
//       return "répondu";
//     }
//     return "non répondu";
//   };

//   const restartQuiz = () => {
//     setUserAnswers([]);
//     setCurrentQuestionIndex(0);
//     setShowResults(false);
//     setScore(0);
//   };

//   const retryLoading = () => {
//     setError(null);
//     setLoading(true);
//     fetchQuiz();
//   };

//   // Vérification précoce de l'ID manquant
//   if (!id) {
//     return (
//       <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{
//         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
//       }}>
//         <Card className="shadow-lg border-0" style={{ maxWidth: '500px' }}>
//           <Card.Header className="bg-danger text-white text-center py-4">
//             <h4 className="mb-0">
//               <i className="bi bi-exclamation-triangle me-2"></i>
//               Erreur d'URL
//             </h4>
//           </Card.Header>
//           <Card.Body className="p-4 text-center">
//             <p className="text-muted mb-4">
//               L'URL ne contient pas d'ID de quiz valide.
//               <br />
//               <small>Vérifiez que l'URL est correcte.</small>
//             </p>
//             <div className="d-flex gap-2 justify-content-center">
//               <Button variant="outline-secondary" onClick={() => navigate(-1)}>
//                 <i className="bi bi-arrow-left me-2"></i>
//                 Retour
//               </Button>
//               <Button variant="primary" onClick={() => navigate('/quizzes')}>
//                 <i className="bi bi-list-ul me-2"></i>
//                 Voir tous les quiz
//               </Button>
//             </div>
//           </Card.Body>
//         </Card>
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{
//         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
//       }}>
//         <div className="text-center text-white">
//           <Spinner animation="border" variant="light" className="mb-3" />
//           <p>Chargement du quiz {id}...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{
//         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
//       }}>
//         <Card className="shadow-lg border-0" style={{ maxWidth: '500px' }}>
//           <Card.Header className="bg-danger text-white text-center py-4">
//             <h4 className="mb-0">
//               <i className="bi bi-exclamation-triangle me-2"></i>
//               Erreur de chargement
//             </h4>
//           </Card.Header>
//           <Card.Body className="p-4 text-center">
//             <p className="text-muted mb-4">{error}</p>
//             <div className="d-flex gap-2 justify-content-center flex-wrap">
//               <Button variant="outline-primary" onClick={retryLoading}>
//                 <i className="bi bi-arrow-repeat me-2"></i>
//                 Réessayer
//               </Button>
//               <Button variant="outline-secondary" onClick={() => navigate(-1)}>
//                 <i className="bi bi-arrow-left me-2"></i>
//                 Retour
//               </Button>
//               <Button variant="primary" onClick={() => navigate('/quizzes')}>
//                 <i className="bi bi-list-ul me-2"></i>
//                 Voir tous les quiz
//               </Button>
//             </div>
//           </Card.Body>
//         </Card>
//       </div>
//     );
//   }

//   if (!quiz) {
//     return (
//       <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{
//         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
//       }}>
//         <Alert variant="warning" className="text-center">
//           <h4>Quiz non disponible</h4>
//           <Button variant="primary" onClick={() => navigate(-1)}>
//             Retour
//           </Button>
//         </Alert>
//       </div>
//     );
//   }

//   if (showResults) {
//     const maxScore = quiz.questions.reduce((total, q) => total + q.points, 0);
//     const percentage = (score / maxScore) * 100;
//     const isPassing = percentage >= 70;
    
//     return (
//       <div className="min-vh-100 py-5" style={{
//         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
//       }}>
//         <div className="container">
//           <Card className="shadow-lg border-0">
//             <Card.Header className={`text-white text-center py-4 ${isPassing ? 'bg-success' : 'bg-danger'}`}>
//               <h2 className="mb-0">
//                 {isPassing ? '🎉 Félicitations !' : '📝 Résultats du Quiz'}
//               </h2>
//               <p className="mb-0 opacity-75">{quiz.titre}</p>
//             </Card.Header>
//             <Card.Body className="p-5 text-center">
//               <div className="mb-4">
//                 <h1 className="display-1 fw-bold" style={{ color: isPassing ? '#28a745' : '#dc3545' }}>
//                   {score}/{maxScore}
//                 </h1>
//                 <h4 className="text-muted">{percentage.toFixed(1)}%</h4>
//                 <div className="mt-3">
//                   <Badge bg={isPassing ? "success" : "danger"} className="fs-6 p-2">
//                     {isPassing ? "Quiz Réussi" : "Quiz Échoué"}
//                   </Badge>
//                 </div>
//               </div>
              
//               <ProgressBar 
//                 now={percentage} 
//                 variant={isPassing ? "success" : "danger"}
//                 className="mb-4"
//                 style={{ height: '20px' }}
//               />
              
//               <div className="row mb-4">
//                 <div className="col-md-3">
//                   <Card className="border-0 bg-light">
//                     <Card.Body>
//                       <h5 className="text-primary">{quiz.questions.length}</h5>
//                       <p className="mb-0 text-muted">Questions</p>
//                     </Card.Body>
//                   </Card>
//                 </div>
//                 <div className="col-md-3">
//                   <Card className="border-0 bg-light">
//                     <Card.Body>
//                       <h5 className="text-success">
//                         {userAnswers.filter((_, index) => {
//                           const question = quiz.questions[index];
//                           const userAnswer = userAnswers.find(a => a.questionIndex === index);
//                           return userAnswer && userAnswer.answer === question.reponse_correcte;
//                         }).length}
//                       </h5>
//                       <p className="mb-0 text-muted">Bonnes réponses</p>
//                     </Card.Body>
//                   </Card>
//                 </div>
//                 <div className="col-md-3">
//                   <Card className="border-0 bg-light">
//                     <Card.Body>
//                       <h5 className="text-danger">
//                         {userAnswers.filter((_, index) => {
//                           const question = quiz.questions[index];
//                           const userAnswer = userAnswers.find(a => a.questionIndex === index);
//                           return userAnswer && userAnswer.answer !== question.reponse_correcte;
//                         }).length}
//                       </h5>
//                       <p className="mb-0 text-muted">Mauvaises réponses</p>
//                     </Card.Body>
//                   </Card>
//                 </div>
//                 <div className="col-md-3">
//                   <Card className="border-0 bg-light">
//                     <Card.Body>
//                       <h5 className="text-warning">
//                         {quiz.questions.length - userAnswers.length}
//                       </h5>
//                       <p className="mb-0 text-muted">Non répondues</p>
//                     </Card.Body>
//                   </Card>
//                 </div>
//               </div>

//               <div className="d-flex gap-3 justify-content-center flex-wrap">
//                 <Button variant="outline-primary" onClick={restartQuiz}>
//                   <i className="bi bi-arrow-repeat me-2"></i>
//                   Recommencer le quiz
//                 </Button>
//                 <Button variant="primary" onClick={() => navigate('/quizzes')}>
//                   <i className="bi bi-list-ul me-2"></i>
//                   Retour aux quiz
//                 </Button>
//               </div>

//               {/* Détail des réponses */}
//               <div className="mt-5 text-start">
//                 <h5 className="mb-3">Détail des réponses :</h5>
//                 <div className="row">
//                   {quiz.questions.map((question, index) => {
//                     const userAnswer = userAnswers.find(a => a.questionIndex === index);
//                     const isCorrect = userAnswer && userAnswer.answer === question.reponse_correcte;
                    
//                     return (
//                       <div key={index} className="col-md-6 mb-3">
//                         <Card className={`border ${isCorrect ? 'border-success' : 'border-danger'}`}>
//                           <Card.Header className={`bg-${isCorrect ? 'success' : 'danger'} text-white py-2`}>
//                             <small>Question {index + 1} - {question.points} point(s)</small>
//                           </Card.Header>
//                           <Card.Body className="p-3">
//                             <p className="fw-bold mb-2">{question.question}</p>
//                             <div className="small">
//                               <p className="mb-1">
//                                 <span className="fw-bold">Votre réponse :</span>{' '}
//                                 <span className={isCorrect ? 'text-success' : 'text-danger'}>
//                                   {userAnswer ? userAnswer.answer : 'Non répondue'}
//                                 </span>
//                               </p>
//                               <p className="mb-0">
//                                 <span className="fw-bold">Réponse correcte :</span>{' '}
//                                 <span className="text-success">{question.reponse_correcte}</span>
//                               </p>
//                             </div>
//                           </Card.Body>
//                         </Card>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </Card.Body>
//           </Card>
//         </div>
//       </div>
//     );
//   }

//   const currentQuestion = quiz.questions[currentQuestionIndex];

//   return (
//     <div className="min-vh-100 py-4" style={{
//       background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
//     }}>
//       <div className="container">
//         <Card className="shadow-lg border-0">
//           <Card.Header className="bg-white border-bottom py-3">
//             <div className="d-flex justify-content-between align-items-center">
//               <div>
//                 <h3 className="mb-1 text-primary">{quiz.titre}</h3>
//                 {quiz.description && (
//                   <p className="text-muted mb-0">{quiz.description}</p>
//                 )}
//               </div>
//               <Badge bg="primary" className="fs-6">
//                 Question {currentQuestionIndex + 1}/{quiz.questions.length}
//               </Badge>
//             </div>
            
//             <ProgressBar 
//               now={calculateProgress()} 
//               variant="primary" 
//               className="mt-3"
//               style={{ height: '8px' }}
//             />
//           </Card.Header>

//           <Card.Body className="p-4">
//             <div className="row">
//               <div className="col-lg-8">
//                 <Card className="border-0 shadow-sm">
//                   <Card.Header className="bg-light">
//                     <h5 className="mb-0">
//                       {currentQuestion.question}
//                       <Badge bg="success" className="ms-2">
//                         {currentQuestion.points} point{currentQuestion.points > 1 ? 's' : ''}
//                       </Badge>
//                     </h5>
//                   </Card.Header>
//                   <Card.Body className="p-4">
//                     {currentQuestion.type === 'choix_multiple' && (
//                       <div>
//                         {currentQuestion.options?.map((option, index) => (
//                           <Form.Check
//                             key={index}
//                             type="radio"
//                             name="choice"
//                             id={`option-${index}`}
//                             label={option}
//                             value={option}
//                             checked={getCurrentAnswer() === option}
//                             onChange={(e) => handleAnswerChange(e.target.value)}
//                             className="mb-3 p-3 border rounded hover-shadow"
//                             style={{ cursor: 'pointer' }}
//                           />
//                         ))}
//                       </div>
//                     )}

//                     {currentQuestion.type === 'vrai_faux' && (
//                       <div>
//                         <Form.Check
//                           type="radio"
//                           name="trueFalse"
//                           id="true"
//                           label="Vrai"
//                           value="vrai"
//                           checked={getCurrentAnswer() === "vrai"}
//                           onChange={(e) => handleAnswerChange(e.target.value)}
//                           className="mb-3 p-3 border rounded hover-shadow"
//                           style={{ cursor: 'pointer' }}
//                         />
//                         <Form.Check
//                           type="radio"
//                           name="trueFalse"
//                           id="false"
//                           label="Faux"
//                           value="faux"
//                           checked={getCurrentAnswer() === "faux"}
//                           onChange={(e) => handleAnswerChange(e.target.value)}
//                           className="p-3 border rounded hover-shadow"
//                           style={{ cursor: 'pointer' }}
//                         />
//                       </div>
//                     )}

//                     {currentQuestion.type === 'texte_libre' && (
//                       <Form.Group>
//                         <Form.Label className="fw-semibold">Votre réponse :</Form.Label>
//                         <Form.Control
//                           as="textarea"
//                           rows={4}
//                           value={getCurrentAnswer()}
//                           onChange={(e) => handleAnswerChange(e.target.value)}
//                           placeholder="Entrez votre réponse..."
//                           className="border-2"
//                         />
//                       </Form.Group>
//                     )}
//                   </Card.Body>
//                 </Card>
//               </div>

//               <div className="col-lg-4">
//                 <Card className="border-0 shadow-sm">
//                   <Card.Header className="bg-light">
//                     <h6 className="mb-0">Navigation</h6>
//                   </Card.Header>
//                   <Card.Body>
//                     <div className="row g-2 mb-4">
//                       {quiz.questions.map((_, index) => (
//                         <div key={index} className="col-3">
//                           <Button
//                             variant={currentQuestionIndex === index ? "primary" : 
//                                     getQuestionStatus(index) === "répondu" ? "success" : "outline-secondary"}
//                             size="sm"
//                             className="w-100"
//                             onClick={() => setCurrentQuestionIndex(index)}
//                           >
//                             {index + 1}
//                           </Button>
//                         </div>
//                       ))}
//                     </div>

//                     <div className="d-grid gap-2">
//                       <Button
//                         variant="outline-primary"
//                         onClick={prevQuestion}
//                         disabled={currentQuestionIndex === 0}
//                       >
//                         <i className="bi bi-arrow-left me-2"></i>
//                         Précédent
//                       </Button>
                      
//                       {currentQuestionIndex < quiz.questions.length - 1 ? (
//                         <Button
//                           variant="primary"
//                           onClick={nextQuestion}
//                         >
//                           Suivant
//                           <i className="bi bi-arrow-right ms-2"></i>
//                         </Button>
//                       ) : (
//                         <Button
//                           variant="success"
//                           onClick={submitQuiz}
//                           disabled={userAnswers.length < quiz.questions.length}
//                         >
//                           <i className="bi bi-check-circle me-2"></i>
//                           Terminer le quiz
//                         </Button>
//                       )}
//                     </div>
//                   </Card.Body>
//                 </Card>

//                 <Card className="border-0 shadow-sm mt-3">
//                   <Card.Header className="bg-light">
//                     <h6 className="mb-0">Progression</h6>
//                   </Card.Header>
//                   <Card.Body>
//                     <div className="text-center">
//                       <div className="mb-2">
//                         <span className="text-success fw-bold">
//                           {userAnswers.length}
//                         </span>
//                         <span className="text-muted mx-1">/</span>
//                         <span>{quiz.questions.length} questions</span>
//                       </div>
//                       <ProgressBar 
//                         now={(userAnswers.length / quiz.questions.length) * 100} 
//                         variant="success" 
//                       />
//                       <small className="text-muted mt-2 d-block">
//                         {quiz.questions.length - userAnswers.length} question(s) restante(s)
//                       </small>
//                     </div>
//                   </Card.Body>
//                 </Card>

//                 {/* Instructions */}
//                 <Card className="border-0 shadow-sm mt-3">
//                   <Card.Header className="bg-light">
//                     <h6 className="mb-0">
//                       <i className="bi bi-info-circle me-2"></i>
//                       Instructions
//                     </h6>
//                   </Card.Header>
//                   <Card.Body>
//                     <small className="text-muted">
//                       <ul className="list-unstyled mb-0">
//                         <li>• Répondez à toutes les questions</li>
//                         <li>• Vous pouvez naviguer entre les questions</li>
//                         <li>• Les réponses sont enregistrées automatiquement</li>
//                         <li>• Vous ne pouvez pas modifier après soumission</li>
//                       </ul>
//                     </small>
//                   </Card.Body>
//                 </Card>
//               </div>
//             </div>
//           </Card.Body>
//         </Card>
//       </div>
//     </div>
//   );
// };

// export default QuizPage;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { quizService } from "../api/services";
import { Card, Button, Form, Alert, Spinner, ProgressBar, Badge, Row, Col } from "react-bootstrap";

interface Question {
  question: string;
  type: "choix_multiple" | "vrai_faux" | "texte_libre";
  options?: string[];
  reponse_correcte: string;
  points: number;
}

interface Quiz {
  id?: number;
  titre: string;
  description?: string;
  cours_id: number;
  questions: Question[];
  created_at?: string;
  updated_at?: string;
  course?: {
    id: number;
    titre: string;
  };
}

interface UserAnswer {
  questionIndex: number;
  answer: string;
  isCorrect?: boolean;
}

const QuizPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);

  useEffect(() => {
    if (id) {
      fetchQuiz();
    }
  }, [id]);

  const fetchQuiz = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await quizService.getById(id!);
      console.log("Réponse API:", response);

      let quizData: Quiz | null = null;

      if (response.data) {
        if (typeof response.data === 'object' && 'titre' in response.data) {
          quizData = response.data as Quiz;
        } else if (typeof response.data === 'object' && 'success' in response.data && response.data.success) {
          quizData = (response.data as any).data;
        }
      }

      if (!quizData) {
        throw new Error("Format de réponse non reconnu");
      }

      if (!quizData.questions || quizData.questions.length === 0) {
        throw new Error("Ce quiz ne contient aucune question");
      }

      setQuiz(quizData);
      
    } catch (error: any) {
      console.error("Erreur:", error);
      setError(error.response?.data?.message || error.message || "Erreur de chargement");
    } finally {
      setLoading(false);
    }
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
  };

  const handleAnswerChange = (answer: string) => {
    const newAnswers = [...userAnswers];
    const existingAnswerIndex = newAnswers.findIndex(a => a.questionIndex === currentQuestionIndex);
    
    if (existingAnswerIndex >= 0) {
      newAnswers[existingAnswerIndex].answer = answer;
    } else {
      newAnswers.push({ 
        questionIndex: currentQuestionIndex, 
        answer 
      });
    }
    
    setUserAnswers(newAnswers);
  };

  const getCurrentAnswer = (): string => {
    const answer = userAnswers.find(a => a.questionIndex === currentQuestionIndex);
    return answer ? answer.answer : "";
  };

  const nextQuestion = () => {
    if (quiz && currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const submitQuiz = () => {
    if (!quiz) return;

    // Calcul du score et vérification des réponses
    const evaluatedAnswers = userAnswers.map(userAnswer => {
      const question = quiz.questions[userAnswer.questionIndex];
      const isCorrect = userAnswer.answer === question.reponse_correcte;
      return {
        ...userAnswer,
        isCorrect
      };
    });

    const totalScore = evaluatedAnswers.reduce((score, answer) => {
      if (answer.isCorrect) {
        return score + quiz.questions[answer.questionIndex].points;
      }
      return score;
    }, 0);

    setUserAnswers(evaluatedAnswers);
    setScore(totalScore);
    setShowResults(true);
  };

  const calculateProgress = (): number => {
    if (!quiz) return 0;
    return ((currentQuestionIndex + 1) / quiz.questions.length) * 100;
  };

  const getQuestionStatus = (index: number): string => {
    if (userAnswers.find(a => a.questionIndex === index)) {
      return "répondu";
    }
    return "non répondu";
  };

  const restartQuiz = () => {
    setUserAnswers([]);
    setCurrentQuestionIndex(0);
    setShowResults(false);
    setScore(0);
    setQuizStarted(false);
  };

  const retryLoading = () => {
    setError(null);
    setLoading(true);
    fetchQuiz();
  };

  // Écran de chargement
  if (loading) {
    return (
      <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }}>
        <div className="text-center text-white">
          <Spinner animation="border" variant="light" className="mb-3" />
          <p>Chargement du quiz...</p>
        </div>
      </div>
    );
  }

  // Écran d'erreur
  if (error) {
    return (
      <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }}>
        <Card className="shadow-lg border-0" style={{ maxWidth: '500px' }}>
          <Card.Header className="bg-danger text-white text-center py-4">
            <h4 className="mb-0">Erreur</h4>
          </Card.Header>
          <Card.Body className="p-4 text-center">
            <p className="text-muted mb-4">{error}</p>
            <div className="d-flex gap-2 justify-content-center">
              <Button variant="outline-primary" onClick={retryLoading}>
                Réessayer
              </Button>
              <Button variant="primary" onClick={() => navigate('/quizzes')}>
                Retour aux quiz
              </Button>
            </div>
          </Card.Body>
        </Card>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }}>
        <Alert variant="warning" className="text-center">
          <h4>Quiz non disponible</h4>
          <Button variant="primary" onClick={() => navigate(-1)}>
            Retour
          </Button>
        </Alert>
      </div>
    );
  }

  // Écran de démarrage du quiz
  if (!quizStarted && !showResults) {
    return (
      <div className="min-vh-100 py-5" style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }}>
        <div className="container">
          <Card className="shadow-lg border-0">
            <Card.Header className="bg-primary text-white text-center py-4">
              <h2 className="mb-0">{quiz.titre}</h2>
            </Card.Header>
            <Card.Body className="p-5 text-center">
              <div className="mb-4">
                <i className="bi bi-puzzle display-1 text-primary mb-3"></i>
                <h3 className="text-dark">Prêt à commencer le quiz ?</h3>
                {quiz.description && (
                  <p className="text-muted mt-3">{quiz.description}</p>
                )}
              </div>

              <Row className="mb-4">
                <Col md={3}>
                  <Card className="border-0 bg-light">
                    <Card.Body>
                      <h5 className="text-primary">{quiz.questions.length}</h5>
                      <p className="mb-0 text-muted">Questions</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={3}>
                  <Card className="border-0 bg-light">
                    <Card.Body>
                      <h5 className="text-success">
                        {quiz.questions.reduce((total, q) => total + q.points, 0)}
                      </h5>
                      <p className="mb-0 text-muted">Points total</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={3}>
                  <Card className="border-0 bg-light">
                    <Card.Body>
                      <h5 className="text-warning">
                        {Math.ceil(quiz.questions.length * 1.5)}
                      </h5>
                      <p className="mb-0 text-muted">Minutes estimées</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={3}>
                  <Card className="border-0 bg-light">
                    <Card.Body>
                      <h5 className="text-info">
                        {quiz.course?.titre || 'Général'}
                      </h5>
                      <p className="mb-0 text-muted">Cours</p>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              <div className="mb-4">
                <h5 className="text-dark mb-3">Instructions :</h5>
                <Row className="text-start">
                  <Col md={6}>
                    <ul className="text-muted">
                      <li>• Répondez à toutes les questions</li>
                      <li>• Navigation libre entre les questions</li>
                      <li>• Réponses enregistrées automatiquement</li>
                    </ul>
                  </Col>
                  <Col md={6}>
                    <ul className="text-muted">
                      <li>• Pas de limite de temps</li>
                      <li>• Correction automatique à la fin</li>
                      <li>• Score basé sur les points par question</li>
                    </ul>
                  </Col>
                </Row>
              </div>

              <div className="d-flex gap-3 justify-content-center">
                <Button variant="outline-secondary" onClick={() => navigate('/quizzes')}>
                  <i className="bi bi-arrow-left me-2"></i>
                  Retour
                </Button>
                <Button variant="success" size="lg" onClick={startQuiz}>
                  <i className="bi bi-play-circle me-2"></i>
                  Commencer le quiz
                </Button>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    );
  }

  // Écran des résultats
  if (showResults) {
    const maxScore = quiz.questions.reduce((total, q) => total + q.points, 0);
    const percentage = (score / maxScore) * 100;
    const isPassing = percentage >= 70;

    return (
      <div className="min-vh-100 py-5" style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }}>
        <div className="container">
          <Card className="shadow-lg border-0">
            <Card.Header className={`text-white text-center py-4 ${isPassing ? 'bg-success' : 'bg-danger'}`}>
              <h2 className="mb-0">
                {isPassing ? '🎉 Félicitations !' : '📝 Résultats du Quiz'}
              </h2>
              <p className="mb-0 opacity-75">{quiz.titre}</p>
            </Card.Header>
            <Card.Body className="p-5">
              <div className="text-center mb-5">
                <h1 className="display-1 fw-bold" style={{ color: isPassing ? '#28a745' : '#dc3545' }}>
                  {score}/{maxScore}
                </h1>
                <h4 className="text-muted">{percentage.toFixed(1)}%</h4>
                <div className="mt-3">
                  <Badge bg={isPassing ? "success" : "danger"} className="fs-6 p-2">
                    {isPassing ? "Quiz Réussi" : "Quiz Échoué"}
                  </Badge>
                </div>
                
                <ProgressBar 
                  now={percentage} 
                  variant={isPassing ? "success" : "danger"}
                  className="mt-4 mb-3"
                  style={{ height: '20px' }}
                />
              </div>
              
              <Row className="mb-5">
                <Col md={3}>
                  <Card className="border-0 bg-light text-center">
                    <Card.Body>
                      <h5 className="text-primary">{quiz.questions.length}</h5>
                      <p className="mb-0 text-muted">Questions</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={3}>
                  <Card className="border-0 bg-light text-center">
                    <Card.Body>
                      <h5 className="text-success">
                        {userAnswers.filter(answer => answer.isCorrect).length}
                      </h5>
                      <p className="mb-0 text-muted">Bonnes réponses</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={3}>
                  <Card className="border-0 bg-light text-center">
                    <Card.Body>
                      <h5 className="text-danger">
                        {userAnswers.filter(answer => !answer.isCorrect).length}
                      </h5>
                      <p className="mb-0 text-muted">Mauvaises réponses</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={3}>
                  <Card className="border-0 bg-light text-center">
                    <Card.Body>
                      <h5 className="text-warning">
                        {quiz.questions.length - userAnswers.length}
                      </h5>
                      <p className="mb-0 text-muted">Non répondues</p>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              <div className="text-center mb-5">
                <div className="d-flex gap-3 justify-content-center flex-wrap">
                  <Button variant="outline-primary" onClick={restartQuiz}>
                    <i className="bi bi-arrow-repeat me-2"></i>
                    Recommencer le quiz
                  </Button>
                  <Button variant="primary" onClick={() => navigate('/quizzes')}>
                    <i className="bi bi-list-ul me-2"></i>
                    Retour aux quiz
                  </Button>
                </div>
              </div>

              {/* Détail des réponses */}
              <div>
                <h4 className="text-center mb-4">Détail des réponses</h4>
                <Row>
                  {quiz.questions.map((question, index) => {
                    const userAnswer = userAnswers.find(a => a.questionIndex === index);
                    const isCorrect = userAnswer?.isCorrect;
                    const hasAnswer = !!userAnswer;
                    
                    return (
                      <Col key={index} lg={6} className="mb-4">
                        <Card className={`border ${hasAnswer ? (isCorrect ? 'border-success' : 'border-danger') : 'border-warning'}`}>
                          <Card.Header className={`${hasAnswer ? (isCorrect ? 'bg-success' : 'bg-danger') : 'bg-warning'} text-white py-3`}>
                            <div className="d-flex justify-content-between align-items-center">
                              <h6 className="mb-0">Question {index + 1}</h6>
                              <Badge bg="light" text="dark">
                                {question.points} point{question.points > 1 ? 's' : ''}
                              </Badge>
                            </div>
                          </Card.Header>
                          <Card.Body>
                            <h6 className="mb-3">{question.question}</h6>
                            
                            <div className="mb-3">
                              <strong>Votre réponse :</strong>
                              <div className={`p-2 rounded ${hasAnswer ? (isCorrect ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger') : 'bg-warning bg-opacity-10 text-warning'}`}>
                                {hasAnswer ? userAnswer.answer : 'Non répondue'}
                                {hasAnswer && (
                                  <i className={`bi ${isCorrect ? 'bi-check-circle-fill text-success' : 'bi-x-circle-fill text-danger'} ms-2`}></i>
                                )}
                              </div>
                            </div>

                            <div className="mb-3">
                              <strong>Réponse correcte :</strong>
                              <div className="p-2 rounded bg-success bg-opacity-10 text-success">
                                {question.reponse_correcte}
                                <i className="bi bi-check-circle-fill text-success ms-2"></i>
                              </div>
                            </div>

                            {question.type === 'choix_multiple' && question.options && (
                              <div>
                                <strong>Options disponibles :</strong>
                                <div className="mt-2">
                                  {question.options.map((option, optIndex) => (
                                    <div key={optIndex} className="form-check">
                                      <input
                                        className="form-check-input"
                                        type="radio"
                                        checked={option === question.reponse_correcte}
                                        readOnly
                                      />
                                      <label className="form-check-label">
                                        {option}
                                        {option === question.reponse_correcte && (
                                          <i className="bi bi-check-circle-fill text-success ms-2"></i>
                                        )}
                                      </label>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </Card.Body>
                        </Card>
                      </Col>
                    );
                  })}
                </Row>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    );
  }

  // Écran du quiz en cours
  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;

  return (
    <div className="min-vh-100 py-4" style={{
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    }}>
      <div className="container">
        <Card className="shadow-lg border-0">
          <Card.Header className="bg-white border-bottom py-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h3 className="mb-1 text-primary">{quiz.titre}</h3>
                <p className="text-muted mb-0 small">
                  Question {currentQuestionIndex + 1} sur {quiz.questions.length}
                  {quiz.course && ` • ${quiz.course.titre}`}
                </p>
              </div>
              <Badge bg="primary" className="fs-6">
                {currentQuestion.points} point{currentQuestion.points > 1 ? 's' : ''}
              </Badge>
            </div>
            
            <ProgressBar 
              now={calculateProgress()} 
              variant="primary" 
              className="mt-3"
              style={{ height: '8px' }}
            />
          </Card.Header>

          <Card.Body className="p-4">
            <Row>
              <Col lg={8}>
                <Card className="border-0 shadow-sm mb-4">
                  <Card.Header className="bg-light">
                    <h5 className="mb-0">
                      {currentQuestion.question}
                    </h5>
                  </Card.Header>
                  <Card.Body className="p-4">
                    {currentQuestion.type === 'choix_multiple' && (
                      <div>
                        {currentQuestion.options?.map((option, index) => (
                          <div key={index} className="mb-3">
                            <Form.Check
                              type="radio"
                              name={`question-${currentQuestionIndex}`}
                              id={`option-${currentQuestionIndex}-${index}`}
                              label={option}
                              value={option}
                              checked={getCurrentAnswer() === option}
                              onChange={(e) => handleAnswerChange(e.target.value)}
                              className="p-3 border rounded"
                              style={{ 
                                cursor: 'pointer',
                                backgroundColor: getCurrentAnswer() === option ? '#e3f2fd' : 'white'
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    {currentQuestion.type === 'vrai_faux' && (
                      <Row>
                        <Col md={6}>
                          <div className="mb-3">
                            <Form.Check
                              type="radio"
                              name={`question-${currentQuestionIndex}`}
                              id="true"
                              label="Vrai"
                              value="vrai"
                              checked={getCurrentAnswer() === "vrai"}
                              onChange={(e) => handleAnswerChange(e.target.value)}
                              className="p-3 border rounded text-center"
                              style={{ 
                                cursor: 'pointer',
                                backgroundColor: getCurrentAnswer() === "vrai" ? '#e3f2fd' : 'white'
                              }}
                            />
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="mb-3">
                            <Form.Check
                              type="radio"
                              name={`question-${currentQuestionIndex}`}
                              id="false"
                              label="Faux"
                              value="faux"
                              checked={getCurrentAnswer() === "faux"}
                              onChange={(e) => handleAnswerChange(e.target.value)}
                              className="p-3 border rounded text-center"
                              style={{ 
                                cursor: 'pointer',
                                backgroundColor: getCurrentAnswer() === "faux" ? '#e3f2fd' : 'white'
                              }}
                            />
                          </div>
                        </Col>
                      </Row>
                    )}

                    {currentQuestion.type === 'texte_libre' && (
                      <Form.Group>
                        <Form.Label className="fw-semibold">Votre réponse :</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={4}
                          value={getCurrentAnswer()}
                          onChange={(e) => handleAnswerChange(e.target.value)}
                          placeholder="Saisissez votre réponse ici..."
                          className="border-2"
                        />
                        <Form.Text className="text-muted">
                          Note: Votre réponse doit correspondre exactement à la réponse attendue pour être considérée comme correcte.
                        </Form.Text>
                      </Form.Group>
                    )}
                  </Card.Body>
                </Card>

                {/* Navigation principale */}
                <Card className="border-0 shadow-sm">
                  <Card.Body className="p-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <Button
                        variant="outline-primary"
                        onClick={prevQuestion}
                        disabled={currentQuestionIndex === 0}
                        size="lg"
                      >
                        <i className="bi bi-arrow-left me-2"></i>
                        Question précédente
                      </Button>
                      
                      {!isLastQuestion ? (
                        <Button
                          variant="primary"
                          onClick={nextQuestion}
                          size="lg"
                        >
                          Question suivante
                          <i className="bi bi-arrow-right ms-2"></i>
                        </Button>
                      ) : (
                        <Button
                          variant="success"
                          onClick={submitQuiz}
                          size="lg"
                        >
                          <i className="bi bi-check-circle me-2"></i>
                          Terminer le quiz
                        </Button>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </Col>

              <Col lg={4}>
                {/* Navigation rapide */}
                <Card className="border-0 shadow-sm mb-4">
                  <Card.Header className="bg-light">
                    <h6 className="mb-0">
                      <i className="bi bi-grid-3x3-gap me-2"></i>
                      Navigation rapide
                    </h6>
                  </Card.Header>
                  <Card.Body>
                    <div className="row g-2">
                      {quiz.questions.map((_, index) => (
                        <div key={index} className="col-3 col-sm-2 col-lg-4">
                          <Button
                            variant={currentQuestionIndex === index ? "primary" : 
                                    getQuestionStatus(index) === "répondu" ? "success" : "outline-secondary"}
                            size="sm"
                            className="w-100 mb-2"
                            onClick={() => setCurrentQuestionIndex(index)}
                          >
                            {index + 1}
                          </Button>
                        </div>
                      ))}
                    </div>
                  </Card.Body>
                </Card>

                {/* Progression */}
                <Card className="border-0 shadow-sm mb-4">
                  <Card.Header className="bg-light">
                    <h6 className="mb-0">Progression</h6>
                  </Card.Header>
                  <Card.Body>
                    <div className="text-center">
                      <div className="mb-2">
                        <span className="text-success fw-bold fs-4">
                          {userAnswers.length}
                        </span>
                        <span className="text-muted mx-2">/</span>
                        <span className="fs-4">{quiz.questions.length}</span>
                      </div>
                      <ProgressBar 
                        now={(userAnswers.length / quiz.questions.length) * 100} 
                        variant="success" 
                        className="mb-2"
                      />
                      <small className="text-muted">
                        {quiz.questions.length - userAnswers.length} question(s) restante(s)
                      </small>
                    </div>
                  </Card.Body>
                </Card>

                {/* Instructions */}
                <Card className="border-0 shadow-sm">
                  <Card.Header className="bg-light">
                    <h6 className="mb-0">
                      <i className="bi bi-info-circle me-2"></i>
                      En cours
                    </h6>
                  </Card.Header>
                  <Card.Body>
                    <div className="small text-muted">
                      <div className="d-flex justify-content-between mb-2">
                        <span>Type :</span>
                        <Badge bg="info">
                          {currentQuestion.type === 'choix_multiple' ? 'Choix multiple' : 
                           currentQuestion.type === 'vrai_faux' ? 'Vrai/Faux' : 'Texte libre'}
                        </Badge>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Points :</span>
                        <Badge bg="success">{currentQuestion.points}</Badge>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span>Réponse :</span>
                        <Badge bg={getCurrentAnswer() ? "success" : "warning"}>
                          {getCurrentAnswer() ? "Saisie" : "En attente"}
                        </Badge>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default QuizPage;