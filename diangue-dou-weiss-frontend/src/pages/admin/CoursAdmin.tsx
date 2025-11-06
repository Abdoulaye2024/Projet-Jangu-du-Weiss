
// import React, { useEffect, useState, FormEvent } from "react";
// import { courseService } from "../../api/services";
// import { Modal, Button, Form } from "react-bootstrap";

// interface Course {
//   id: number;
//   titre: string;
//   description?: string;
//   video_url?: string;
// }

// export default function CoursAdmin() {
//   const [courses, setCourses] = useState<Course[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [editMode, setEditMode] = useState(false);
//   const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
//   const [formData, setFormData] = useState({
//     titre: "",
//     description: "",
//     video: null as File | null,
//   });

//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   const fetchCourses = async () => {
//     try {
//       const response = await courseService.getAll();
//       setCourses(response.data);
//     } catch (error) {
//       console.error("Erreur chargement des cours :", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleShowAdd = () => {
//     setEditMode(false);
//     setFormData({ titre: "", description: "", video: null });
//     setShowModal(true);
//   };

//   const handleEdit = (course: Course) => {
//     setEditMode(true);
//     setSelectedCourse(course);
//     setFormData({
//       titre: course.titre,
//       description: course.description || "",
//       video: null,
//     });
//     setShowModal(true);
//   };

//   const handleDelete = async (id: number) => {
//     if (!window.confirm("Supprimer ce cours ?")) return;
//     try {
//       await courseService.delete(id);
//       await fetchCourses();
//       alert("Cours supprimé avec succès !");
//     } catch (error) {
//       alert("Erreur lors de la suppression du cours.");
//     }
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();

//     if (formData.video && formData.video.size > 500 * 1024 * 1024) {
//       alert("La taille du fichier ne doit pas dépasser 500 Mo !");
//       return;
//     }

//     const data = new FormData();
//     data.append("titre", formData.titre);
//     data.append("description", formData.description);
//     if (formData.video) data.append("video", formData.video);

//     try {
//       if (editMode && selectedCourse) {
//         await courseService.update(selectedCourse.id, data);
//         alert("Cours modifié avec succès !");
//       } else {
//         await courseService.create(data);
//         alert("Cours ajouté avec succès !");
//       }

//       setShowModal(false);
//       await fetchCourses();
//     } catch (error) {
//       alert("Erreur lors de l’enregistrement du cours.");
//     }
//   };

//   return (
//     <div
//       className="min-vh-100 p-4"
//       style={{
//         background: "linear-gradient(135deg, #dc3545 0%, #007bff 100%)",
//         color: "white",
//       }}
//     >
//       <div className="container bg-white rounded-4 shadow-lg p-4">
//         <div className="d-flex justify-content-between align-items-center mb-4">
//           <h2 className="fw-bold text-dark">Gestion des Cours</h2>
//           <Button
//             variant="primary"
//             className="fw-bold"
//             onClick={handleShowAdd}
//             style={{
//               background: "linear-gradient(90deg, #dc3545, #007bff)",
//               border: "none",
//             }}
//           >
//             + Ajouter un cours
//           </Button>
//         </div>

//         {loading ? (
//           <div className="text-center py-5">
//             <div className="spinner-border text-primary" role="status"></div>
//           </div>
//         ) : (
//           <div className="table-responsive">
//             <table className="table table-bordered align-middle">
//               <thead
//                 style={{
//                   background: "linear-gradient(90deg, #dc3545, #007bff)",
//                   color: "white",
//                 }}
//               >
//                 <tr>
//                   <th>ID</th>
//                   <th>Titre</th>
//                   <th>Description</th>
//                   <th>Vidéo</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {courses.length > 0 ? (
//                   courses.map((c) => (
//                     <tr key={c.id}>
//                       <td>{c.id}</td>
//                       <td>{c.titre}</td>
//                       <td>{c.description || "—"}</td>
//                       <td>
//                         {c.video_url ? (
//                           <a
//                             href={c.video_url}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-primary"
//                           >
//                             Voir la vidéo
//                           </a>
//                         ) : (
//                           "Aucune"
//                         )}
//                       </td>
//                       <td>
//                         <button
//                           className="btn btn-sm btn-warning me-2"
//                           onClick={() => handleEdit(c)}
//                         >
//                           <i className="bi bi-pencil-square"></i>
//                         </button>
//                         <button
//                           className="btn btn-sm btn-danger"
//                           onClick={() => handleDelete(c.id)}
//                         >
//                           <i className="bi bi-trash"></i>
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan={5} className="text-center py-3">
//                       Aucun cours disponible
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* Modal d’ajout / modification */}
//       <Modal
//         show={showModal}
//         onHide={() => setShowModal(false)}
//         centered
//         backdrop="static"
//       >
//         <Modal.Header
//           closeButton
//           style={{
//             background: "linear-gradient(90deg, #dc3545, #007bff)",
//             color: "white",
//           }}
//         >
//           <Modal.Title>
//             {editMode ? "Modifier un Cours" : "Ajouter un Cours"}
//           </Modal.Title>
//         </Modal.Header>

//         <Form onSubmit={handleSubmit}>
//           <Modal.Body>
//             <Form.Group className="mb-3">
//               <Form.Label>Titre</Form.Label>
//               <Form.Control
//                 type="text"
//                 required
//                 value={formData.titre}
//                 onChange={(e) =>
//                   setFormData({ ...formData, titre: e.target.value })
//                 }
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Description</Form.Label>
//               <Form.Control
//                 as="textarea"
//                 rows={3}
//                 value={formData.description}
//                 onChange={(e) =>
//                   setFormData({ ...formData, description: e.target.value })
//                 }
//               />
//             </Form.Group>

//             <Form.Group>
//               <Form.Label>Vidéo (max 500 Mo)</Form.Label>
//               <Form.Control
//                 type="file"
//                 accept="video/mp4,video/avi,video/mkv,video/mov,video/webm"
//                 onChange={(e) =>
//                   setFormData({
//                     ...formData,
//                     video: e.target.files ? e.target.files[0] : null,
//                   })
//                 }
//               />
//               <Form.Text muted>
//                 Formats acceptés : mp4, avi, mkv, mov, webm
//               </Form.Text>
//             </Form.Group>
//           </Modal.Body>

//           <Modal.Footer>
//             <Button variant="secondary" onClick={() => setShowModal(false)}>
//               Annuler
//             </Button>
//             <Button
//               type="submit"
//               style={{
//                 background: "linear-gradient(90deg, #dc3545, #007bff)",
//                 border: "none",
//               }}
//             >
//               {editMode ? "Modifier" : "Créer"}
//             </Button>
//           </Modal.Footer>
//         </Form>
//       </Modal>
//     </div>
//   );
// }


import React, { useEffect, useState, FormEvent } from "react";
import { courseService } from "../../api/services";
import { Modal, Button, Form, Alert } from "react-bootstrap";

interface Course {
  id: number;
  titre: string;
  description?: string;
  video_url?: string;
  created_at?: string;
  updated_at?: string;
}

export default function CoursAdmin() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    video: null as File | null,
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await courseService.getAll();
      setCourses(response.data || []);
    } catch (error: any) {
      console.error("Erreur chargement des cours :", error);
      setError("Erreur lors du chargement des cours");
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  const handleShowAdd = () => {
    setEditMode(false);
    setSelectedCourse(null);
    setFormData({ titre: "", description: "", video: null });
    setError(null);
    setSuccess(null);
    setShowModal(true);
  };

  const handleEdit = (course: Course) => {
    setEditMode(true);
    setSelectedCourse(course);
    setFormData({
      titre: course.titre,
      description: course.description || "",
      video: null,
    });
    setError(null);
    setSuccess(null);
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce cours ?")) return;
    
    try {
      await courseService.delete(id);
      setSuccess("Cours supprimé avec succès !");
      await fetchCourses();
    } catch (error: any) {
      console.error("Erreur suppression :", error);
      setError("Erreur lors de la suppression du cours");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Validation
    if (!formData.titre.trim()) {
      setError("Le titre est obligatoire");
      return;
    }

    if (!editMode && !formData.video) {
      setError("La vidéo est obligatoire pour un nouveau cours");
      return;
    }

    if (formData.video && formData.video.size > 500 * 1024 * 1024) {
      setError("La taille du fichier ne doit pas dépasser 500 Mo !");
      return;
    }

    const data = new FormData();
    data.append("titre", formData.titre);
    data.append("description", formData.description);
    if (formData.video) {
      data.append("video", formData.video);
    }

    try {
      if (editMode && selectedCourse) {
        await courseService.update(selectedCourse.id, data);
        setSuccess("Cours modifié avec succès !");
      } else {
        await courseService.create(data);
        setSuccess("Cours ajouté avec succès !");
      }

      setShowModal(false);
      await fetchCourses();
    } catch (error: any) {
      console.error("Erreur enregistrement :", error);
      const errorMessage = error.response?.data?.message || "Erreur lors de l'enregistrement du cours";
      setError(errorMessage);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;
    setFormData(prev => ({ ...prev, video: file }));
  };

  return (
    <div
      className="min-vh-100 p-4"
      style={{
        background: "linear-gradient(135deg, #dc3545 0%, #007bff 100%)",
        color: "white",
      }}
    >
      <div className="container bg-white rounded-4 shadow-lg p-4">
        {/* En-tête avec bouton */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-dark">
            <i className="bi bi-play-btn me-2 text-primary"></i>
            Gestion des Cours
          </h2>
          <Button
            variant="primary"
            className="fw-bold d-flex align-items-center"
            onClick={handleShowAdd}
            style={{
              background: "linear-gradient(90deg, #dc3545, #007bff)",
              border: "none",
              borderRadius: '25px',
              padding: '10px 20px'
            }}
          >
            <i className="bi bi-plus-circle me-2"></i>
            Ajouter un cours
          </Button>
        </div>

        {/* Messages d'alerte */}
        {error && (
          <Alert variant="danger" dismissible onClose={() => setError(null)}>
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
          </Alert>
        )}
        {success && (
          <Alert variant="success" dismissible onClose={() => setSuccess(null)}>
            <i className="bi bi-check-circle me-2"></i>
            {success}
          </Alert>
        )}

        {/* Tableau des cours */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Chargement...</span>
            </div>
            <p className="text-dark mt-2">Chargement des cours...</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered align-middle table-hover">
              <thead
                style={{
                  background: "linear-gradient(90deg, #dc3545, #007bff)",
                  color: "white",
                }}
              >
                <tr>
                  <th>ID</th>
                  <th>Titre</th>
                  <th>Description</th>
                  <th>Vidéo</th>
                  <th>Date Création</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses && courses.length > 0 ? (
                  courses.map((course) => (
                    <tr key={course.id} className="text-dark">
                      <td className="fw-bold">#{course.id}</td>
                      <td>
                        <strong>{course.titre}</strong>
                      </td>
                      <td>
                        {course.description ? (
                          <span title={course.description}>
                            {course.description.length > 50 
                              ? `${course.description.substring(0, 50)}...` 
                              : course.description
                            }
                          </span>
                        ) : (
                          <span className="text-muted fst-italic">—</span>
                        )}
                      </td>
                      <td>
                        {course.video_url ? (
                          <div className="d-flex align-items-center">
                            <i className="bi bi-play-circle-fill text-success me-2"></i>
                            <a
                              href={course.video_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary text-decoration-none"
                            >
                              Voir la vidéo
                            </a>
                          </div>
                        ) : (
                          <span className="text-muted fst-italic">
                            <i className="bi bi-x-circle me-1"></i>
                            Aucune vidéo
                          </span>
                        )}
                      </td>
                      <td>
                        <small className="text-muted">
                          {course.created_at ? new Date(course.created_at).toLocaleDateString('fr-FR') : '—'}
                        </small>
                      </td>
                      <td>
                        <div className="btn-group">
                          <button
                            className="btn btn-sm btn-outline-warning me-1"
                            onClick={() => handleEdit(course)}
                            title="Modifier"
                          >
                            <i className="bi bi-pencil-square"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(course.id)}
                            title="Supprimer"
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-4 text-muted">
                      <i className="bi bi-inbox display-4 d-block mb-2"></i>
                      Aucun cours disponible
                      <br />
                      <small>Cliquez sur "Ajouter un cours" pour commencer</small>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal d'ajout/modification */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
        backdrop="static"
        size="lg"
      >
        <Modal.Header
          closeButton
          style={{
            background: "linear-gradient(90deg, #dc3545, #007bff)",
            color: "white",
          }}
        >
          <Modal.Title className="fw-bold">
            <i className={`bi ${editMode ? 'bi-pencil' : 'bi-plus-circle'} me-2`}></i>
            {editMode ? "Modifier le Cours" : "Ajouter un Nouveau Cours"}
          </Modal.Title>
        </Modal.Header>

        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {error && (
              <Alert variant="danger" className="mb-3">
                <i className="bi bi-exclamation-triangle me-2"></i>
                {error}
              </Alert>
            )}

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">
                Titre du Cours <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="text"
                required
                placeholder="Entrez le titre du cours"
                value={formData.titre}
                onChange={(e) =>
                  setFormData({ ...formData, titre: e.target.value })
                }
                className="border-2"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Décrivez le contenu du cours..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="border-2"
              />
              <Form.Text className="text-muted">
                Cette description aidera les étudiants à comprendre le contenu du cours.
              </Form.Text>
            </Form.Group>

            <Form.Group>
              <Form.Label className="fw-semibold">
                {editMode ? "Nouvelle Vidéo (optionnel)" : "Vidéo du Cours"} 
                {!editMode && <span className="text-danger"> *</span>}
              </Form.Label>
              <Form.Control
                type="file"
                accept="video/mp4,video/avi,video/mkv,video/mov,video/webm"
                onChange={handleFileChange}
                className="border-2"
              />
              <Form.Text className="text-muted">
                <div>
                  <i className="bi bi-info-circle me-1"></i>
                  Formats supportés: MP4, AVI, MKV, MOV, WEBM
                </div>
                <div>
                  <i className="bi bi-file-earmark-zip me-1"></i>
                  Taille maximale: 500 Mo
                </div>
                {editMode && selectedCourse?.video_url && (
                  <div className="mt-2">
                    <i className="bi bi-play-btn me-1 text-primary"></i>
                    Vidéo actuelle:{" "}
                    <a 
                      href={selectedCourse.video_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-decoration-none"
                    >
                      Voir la vidéo
                    </a>
                  </div>
                )}
              </Form.Text>
            </Form.Group>
          </Modal.Body>

          <Modal.Footer>
            <Button 
              variant="outline-secondary" 
              onClick={() => setShowModal(false)}
            >
              <i className="bi bi-x-circle me-2"></i>
              Annuler
            </Button>
            <Button
              type="submit"
              style={{
                background: "linear-gradient(90deg, #dc3545, #007bff)",
                border: "none",
                borderRadius: '25px',
                padding: '8px 20px'
              }}
            >
              <i className={`bi ${editMode ? 'bi-check' : 'bi-plus'} me-2`}></i>
              {editMode ? "Modifier le Cours" : "Créer le Cours"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}