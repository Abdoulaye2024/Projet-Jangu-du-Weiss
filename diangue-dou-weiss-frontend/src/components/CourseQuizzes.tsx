// // src/components/CourseQuizzes.tsx
// import React, { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import { quizService, courseService } from "../api/services";
// import { Card, Button, Row, Col, Badge, Spinner, Alert } from "react-bootstrap";

// // === Types locaux ===
// interface Question {
//   id?: number;
//   question: string;
//   type: "choix_multiple" | "vrai_faux" | "texte_libre";
//   options?: string[];
//   reponse_correcte?: string;
//   points?: number;
// }

// interface Quiz {
//   id: number;
//   titre: string;
//   description?: string;
//   cours_id: number;
//   questions?: Question[];
//   course?: {
//     id: number;
//     titre: string;
//   };
// }

// interface Course {
//   id: number;
//   titre: string;
//   description?: string;
// }

// // Interface générique pour l'API Laravel (format que tu utilises)
// interface ApiResponse<T> {
//   success: boolean;
//   data?: T;
//   message?: string;
// }

// // === Composant ===
// const CourseQuizzes: React.FC = () => {
//   const { courseId } = useParams<{ courseId: string }>();
//   const [quizzes, setQuizzes] = useState<Quiz[]>([]);
//   const [course, setCourse] = useState<Course | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     if (!courseId) return;
//     fetchData();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [courseId]);

//   // Petit helper pour extraire proprement data d'une réponse
//   const extractData = <T,>(resp: any): T | undefined => {
//     if (!resp) return undefined;
//     if (typeof resp !== "object") return undefined;
//     // cas où resp.data est déjà l'ApiResponse (axios)
//     const payload = resp.data ?? resp;
//     if (payload && typeof payload === "object" && "success" in payload) {
//       return payload.success ? payload.data : undefined;
//     }
//     // fallback : payload directement (moins probable avec ton backend)
//     return payload as T;
//   };

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       // on récupère tous les quizzes (ton backend fournit getByCourse; si tu préfères, utilise quizService.getByCourse)
//       const [quizzesResponse, courseResponse] = await Promise.all([
//         quizService.getAll(),              // attend: AxiosResponse<ApiResponse<Quiz[]>>
//         courseService.getById(Number(courseId)) // attend: AxiosResponse<ApiResponse<Course>>
//       ]);

//       const allQuizzes = extractData<Quiz[]>(quizzesResponse) ?? [];
//       const courseData = extractData<Course>(courseResponse) ?? null;

//       // Filtrer les quizzes par cours (sécurité si getAll renvoie +)
//       const courseQuizzes = allQuizzes.filter((quiz) =>
//         Number(quiz.cours_id) === Number(courseId)
//       );

//       setQuizzes(courseQuizzes);
//       setCourse(courseData);
//     } catch (err: any) {
//       console.error("Erreur:", err);
//       // Priorise message renvoyé par le serveur
//       const serverMsg =
//         err?.response?.data?.message ||
//         err?.message ||
//         "Erreur lors du chargement des données";
//       setError(serverMsg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // === UI ===
//   if (loading) {
//     return (
//       <div className="container py-5 text-center">
//         <Spinner animation="border" variant="primary" />
//         <p className="mt-2">Chargement...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container py-5">
//         <Alert variant="danger">{error}</Alert>
//       </div>
//     );
//   }

//   return (
//     <div className="container py-4">
//       {/* En-tête du cours */}
//       {course && (
//         <Card className="bg-primary text-white mb-4">
//           <Card.Body className="p-4">
//             <h1 className="mb-2">{course.titre}</h1>
//             {course.description && <p className="mb-0 opacity-75">{course.description}</p>}
//             <Badge bg="light" text="dark" className="mt-2 fs-6">
//               {quizzes.length} quiz disponible(s)
//             </Badge>
//           </Card.Body>
//         </Card>
//       )}

//       {/* Liste des quizzes */}
//       {quizzes.length === 0 ? (
//         <Card className="text-center py-5">
//           <Card.Body>
//             <i className="bi bi-puzzle display-1 text-muted mb-3"></i>
//             <h4 className="text-muted">Aucun quiz disponible pour ce cours</h4>
//             <p className="text-muted mb-4">Les quizzes de ce cours seront bientôt disponibles.</p>
//             <Button variant="primary" as={Link} to="/courses">
//               Retour aux cours
//             </Button>
//           </Card.Body>
//         </Card>
//       ) : (
//         <Row>
//           {quizzes.map((quiz) => {
//             const questionsCount = quiz.questions?.length ?? 0;
//             const totalPoints = (quiz.questions ?? []).reduce(
//               (sum, q) => sum + (q.points ?? 0),
//               0
//             );

//             return (
//               <Col key={quiz.id} lg={6} className="mb-4">
//                 <Card className="h-100 shadow-sm">
//                   <Card.Header className="bg-light">
//                     <h5 className="mb-0">{quiz.titre}</h5>
//                   </Card.Header>
//                   <Card.Body className="d-flex flex-column">
//                     <p className="text-muted flex-grow-1">
//                       {quiz.description || "Testez vos connaissances avec ce quiz."}
//                     </p>

//                     <div className="mb-3">
//                       <div className="d-flex justify-content-between small text-muted">
//                         <span>
//                           <i className="bi bi-question-circle me-1"></i>
//                           {questionsCount} questions
//                         </span>
//                         <span>
//                           <i className="bi bi-star me-1"></i>
//                           {totalPoints} points
//                         </span>
//                       </div>
//                     </div>

//                     <div className="d-grid gap-2">
//                       <Button as={Link} to={`/quiz/${quiz.id}`} variant="primary" size="lg">
//                         <i className="bi bi-play-circle me-2"></i>
//                         Commencer le quiz
//                       </Button>
//                     </div>
//                   </Card.Body>
//                 </Card>
//               </Col>
//             );
//           })}
//         </Row>
//       )}
//     </div>
//   );
// };

// export default CourseQuizzes;
