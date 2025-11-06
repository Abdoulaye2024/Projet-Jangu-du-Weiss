
// // src/pages/admin/UsersAdmin.tsx
// import React, { useState, useEffect } from 'react';
// import api from '../../api/axiosConfig';

// interface User {
//   id: number;
//   nom: string;
//   telephone: string;
//   role: string;
//   created_at?: string;
// }

// const UsersAdmin: React.FC = () => {
//   const [users, setUsers] = useState<User[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [search, setSearch] = useState<string>('');

//   const fetchUsers = async (): Promise<void> => {
//     try {
//       setLoading(true);
//       setError(null);

//       const response = await api.get('/users', {
//         params: { search },
//       });

//       setUsers(response.data.data || response.data); // compatibilité Laravel pagination
//     } catch (err: any) {
//       setError(
//         err.response?.data?.message || 'Erreur lors du chargement des utilisateurs'
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, [search]);

//   if (loading) return <div className="text-center text-light">Chargement...</div>;

//   return (
//     <div
//       className="container mt-4 text-light"
//       style={{
//         background: 'linear-gradient(135deg, #dc3545, #007bff, #ffffff)',
//         minHeight: '100vh',
//         borderRadius: '10px',
//         padding: '20px'
//       }}
//     >
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <h2 className="fw-bold text-white">Gestion des Utilisateurs</h2>
//         <input
//           type="text"
//           className="form-control w-25"
//           placeholder="Rechercher un utilisateur..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       {error && <div className="alert alert-danger text-center">{error}</div>}

//       <div className="card bg-transparent border-light">
//         <div className="card-body">
//           <div className="table-responsive">
//             <table className="table table-dark table-striped">
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Nom</th>
//                   <th>Téléphone</th>
//                   <th>Rôle</th>
//                   <th>Date d'inscription</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {users.length > 0 ? (
//                   users.map((user) => (
//                     <tr key={user.id}>
//                       <td>{user.id}</td>
//                       <td>{user.nom}</td>
//                       <td>{user.telephone}</td>
//                       <td>
//                         <span className={`badge ${user.role === 'admin' ? 'bg-warning' : 'bg-info'}`}>
//                           {user.role}
//                         </span>
//                       </td>
//                       <td>{user.created_at ? new Date(user.created_at).toLocaleDateString() : '---'}</td>
//                       <td>
//                         <button className="btn btn-outline-primary btn-sm me-2">
//                           <i className="bi bi-pencil"></i>
//                         </button>
//                         <button className="btn btn-outline-danger btn-sm">
//                           <i className="bi bi-trash"></i>
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan={6} className="text-center text-light">Aucun utilisateur trouvé</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UsersAdmin;


import React, { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { Modal, Button, Form } from 'react-bootstrap';

interface User {
  id: number;
  nom: string;
  telephone: string;
  role: string;
  created_at?: string;
}

const UsersAdmin: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>('');

  // Pour modal ajouter / modifier
  const [showModal, setShowModal] = useState(false);
  const [modalUser, setModalUser] = useState<Partial<User & { mot_de_passe?: string }>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  // FETCH USERS
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get('/users', { params: { search } });
      setUsers(response.data.data || response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des utilisateurs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search]);

  // Ouvrir modal ajouter
  const handleAdd = () => {
    setModalUser({
      nom: '',
      telephone: '',
      role: 'user',
      mot_de_passe: Math.random().toString(36).slice(-8), // mot de passe généré
    });
    setIsEditMode(false);
    setShowModal(true);
  };

  // Ouvrir modal modifier
  const handleEdit = (user: User) => {
    setModalUser({ ...user });
    setIsEditMode(true);
    setShowModal(true);
  };

  // Supprimer utilisateur
  const handleDelete = async (id: number) => {
    if (!window.confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) return;
    try {
      await api.delete(`/users/${id}`);
      setUsers(users.filter(u => u.id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Erreur lors de la suppression');
    }
  };

  // Soumettre ajout / modification
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (isEditMode && modalUser.id) {
        await api.put(`/users/${modalUser.id}`, modalUser);
      } else {
        await api.post('/users', modalUser);
      }
      setShowModal(false);
      fetchUsers(); // recharger liste
    } catch (err: any) {
      alert(err.response?.data?.message || 'Erreur lors de l\'enregistrement');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="container mt-4 text-dark w-100"
      style={{
        background: 'linear-gradient(135deg, #dc3545, #007bff, #ffffff)',
        minHeight: '100vh',
        borderRadius: '10px',
        padding: '20px'
      }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-white">Gestion des Utilisateurs</h2>
        <div className="d-flex gap-2">
          <input
            type="text"
            className="form-control"
            placeholder="Rechercher..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button className="btn btn-warning text-white" onClick={handleAdd}>
            Ajouter
          </button>
        </div>
      </div>

      {error && <div className="alert alert-danger text-center">{error}</div>}

      <div className="card border-light">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-borderless align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nom</th>
                  <th>Téléphone</th>
                  <th>Rôle</th>
                  <th>Date d'inscription</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.nom}</td>
                    <td>{user.telephone}</td>
                    <td>
                      <span className={`badge ${user.role === 'admin' ? 'bg-warning' : 'bg-info'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>{user.created_at ? new Date(user.created_at).toLocaleDateString() : '---'}</td>
                    <td>
                      <button className="btn btn-primary btn-sm me-2" onClick={() => handleEdit(user)}>
                        Modifier
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(user.id)}>
                        Supprimer
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={6} className="text-center">Aucun utilisateur trouvé</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{isEditMode ? 'Modifier Utilisateur' : 'Ajouter Utilisateur'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Nom</Form.Label>
              <Form.Control
                type="text"
                required
                value={modalUser.nom || ''}
                onChange={e => setModalUser({ ...modalUser, nom: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Téléphone</Form.Label>
              <Form.Control
                type="tel"
                required
                value={modalUser.telephone || ''}
                onChange={e => setModalUser({ ...modalUser, telephone: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Rôle</Form.Label>
              <Form.Select
                value={modalUser.role || 'user'}
                onChange={e => setModalUser({ ...modalUser, role: e.target.value })}
              >
                <option value="user">Utilisateur</option>
                <option value="admin">Administrateur</option>
              </Form.Select>
            </Form.Group>
            {!isEditMode && (
              <Form.Group className="mb-3">
                <Form.Label>Mot de passe généré</Form.Label>
                <Form.Control type="text" readOnly value={modalUser.mot_de_passe} />
                <Form.Text>Vous pouvez copier ce mot de passe et le donner à l’utilisateur.</Form.Text>
              </Form.Group>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Annuler</Button>
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default UsersAdmin;
