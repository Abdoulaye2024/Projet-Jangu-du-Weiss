// // src/components/AdminNavbar.tsx
// import React, { useContext, useState } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { AuthContext } from '../../context/AuthContext';

// const AdminNavbar: React.FC = () => {
//   const auth = useContext(AuthContext);
//   if (!auth) throw new Error('AuthContext must be used within an AuthProvider');

//   const { user, logout } = auth;
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   const isActive = (path: string) => location.pathname.startsWith(path);

//   return (
//     <div className="d-flex">
//       {/* Sidebar verticale */}
//       <nav
//         className={`d-flex flex-column position-fixed vh-100 shadow`}
//         style={{
//           width: isCollapsed ? '60px' : '220px',
//           backgroundColor: '#dc3545', // rouge principal
//           color: '#fff',
//           transition: 'width 0.3s',
//           padding: '1rem'
//         }}
//       >
//         {/* Logo */}
//         <Link to="/admin/dashboard" className="d-flex align-items-center mb-4 text-decoration-none text-white">
//           <i className="bi bi-shield-lock-fill fs-3 me-2"></i>
//           {!isCollapsed && <span className="fs-5 fw-bold">Administration</span>}
//         </Link>

//         {/* Toggle Button */}
//         <button
//           className="btn btn-outline-light btn-sm mb-4"
//           onClick={() => setIsCollapsed(!isCollapsed)}
//           title="Réduire / Agrandir"
//           type="button"
//         >
//           <i className={`bi ${isCollapsed ? 'bi-arrow-right-square' : 'bi-arrow-left-square'}`}></i>
//         </button>

//         {/* Menu */}
//         <ul className="nav nav-pills flex-column mb-auto">
//           {[
//             { path: '/admin/dashboard', label: 'Tableau de Bord', icon: 'bi-speedometer2' },
//             { path: '/admin/users', label: 'Utilisateurs', icon: 'bi-people-fill' },
//             { path: '/admin/cours', label: 'Cours', icon: 'bi-play-btn' },
//             { path: '/admin/quiz', label: 'Quiz', icon: 'bi-question-circle' },
//             { path: '/admin/paiements', label: 'Paiements', icon: 'bi-credit-card' },
//             { path: '/accueil', label: 'Accueil', icon: 'bi-house' } // lien vers espace utilisateur
//           ].map((item) => (
//             <li key={item.path} className="mb-2">
//               <Link
//                 to={item.path}
//                 className={`nav-link d-flex align-items-center text-white ${
//                   isActive(item.path) ? 'bg-primary' : ''
//                 }`}
//                 style={{
//                   borderRadius: '0.375rem',
//                   padding: '0.5rem 0.75rem',
//                   transition: 'background-color 0.2s'
//                 }}
//               >
//                 <i className={`bi ${item.icon} me-2`}></i>
//                 {!isCollapsed && item.label}
//               </Link>
//             </li>
//           ))}
//         </ul>

//         <hr className="text-light" />

//         {/* Bouton Déconnexion directement dans la sidebar */}
//         <button
//           type="button"
//           className="btn btn-outline-light w-100 d-flex align-items-center justify-content-start mt-auto"
//           onClick={handleLogout}
//         >
//           <i className="bi bi-box-arrow-right me-2"></i>
//           {!isCollapsed && <span>Déconnexion</span>}
//         </button>
//       </nav>

//       {/* Contenu principal */}
//       <main
//         className="flex-grow-1"
//         style={{
//           marginLeft: isCollapsed ? '60px' : '220px',
//           transition: 'margin-left 0.3s',
//           padding: '20px',
//           minHeight: '100vh'
//         }}
//       >
//         {/* Ici les pages enfants via Outlet ou contenu principal */}
//       </main>
//     </div>
//   );
// };

// export default AdminNavbar;


// src/components/AdminNavbar.tsx
import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const AdminNavbar: React.FC = () => {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('AuthContext must be used within an AuthProvider');

  const { user, logout } = auth;
  const location = useLocation();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <div className="d-flex">
      {/* Sidebar verticale */}
      <nav
        className={`d-flex flex-column position-fixed vh-100 shadow`}
        style={{
          width: isCollapsed ? '60px' : '230px',
          background: 'linear-gradient(180deg, #dc3545 0%, #007bff 100%)', // 🔥 Dégradé rouge → bleu
          color: '#fff',
          transition: 'width 0.3s',
          padding: '1rem'
        }}
      >
        {/* Logo / Titre */}
        <Link to="/admin/dashboard" className="d-flex align-items-center mb-3 text-decoration-none text-white">
          {/* Profil de l’utilisateur (juste après le titre) */}
          {user && (
            <div
              className="d-flex align-items-center mb-4 p-2 rounded"
              style={{
                backgroundColor: 'rgba(255,255,255,0.15)',
                transition: 'background 0.3s',
              }}
            >
              <div
                className="rounded-circle d-flex justify-content-center align-items-center me-2"
                style={{
                  width: '45px',
                  height: '45px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}
              >
                <i className="bi bi-person-fill text-white fs-5"></i>
              </div>
              {!isCollapsed && (
                <div>
                  <div className="fw-bold">{user.nom}</div>
                  <small className="text-light opacity-75">
                    {user.role === 'admin' ? 'Administrateur' : 'Étudiant'}
                  </small>
                </div>
              )}
            </div>
          )}
        </Link>

        {/* Bouton Réduire / Agrandir */}
        <button
          className="btn btn-outline-light btn-sm mb-3"
          onClick={() => setIsCollapsed(!isCollapsed)}
          title="Réduire / Agrandir"
          type="button"
        >
          <i className={`bi ${isCollapsed ? 'bi-arrow-right-square' : 'bi-arrow-left-square'}`}></i>
        </button>

        {/* Menu */}
        <ul className="nav nav-pills flex-column mb-auto">
          {[
            { path: '/admin/dashboard', label: 'Tableau de Bord', icon: 'bi-speedometer2' },
            { path: '/admin/users', label: 'Utilisateurs', icon: 'bi-people-fill' },
            { path: '/admin/cours', label: 'Cours', icon: 'bi-play-btn' },
            { path: '/admin/quiz', label: 'Quiz', icon: 'bi-question-circle' },
            { path: '/admin/paiements', label: 'Paiements', icon: 'bi-credit-card' },
            { path: '/accueil', label: 'Accueil', icon: 'bi-house' },
          ].map((item) => (
            <li key={item.path} className="mb-2">
              <Link
                to={item.path}
                className={`nav-link d-flex align-items-center text-white ${isActive(item.path) ? 'bg-primary' : ''
                  }`}
                style={{
                  borderRadius: '0.375rem',
                  padding: '0.5rem 0.75rem',
                  transition: 'background-color 0.2s',
                }}
              >
                <i className={`bi ${item.icon} me-2`}></i>
                {!isCollapsed && item.label}
              </Link>
            </li>
          ))}
        </ul>

        <hr className="text-light" />

        {/* Déconnexion */}
        <button
          type="button"
          className="btn btn-outline-light w-100 d-flex align-items-center justify-content-start mt-auto"
          onClick={handleLogout}
        >
          <i className="bi bi-box-arrow-right me-2"></i>
          {!isCollapsed && <span>Déconnexion</span>}
        </button>
      </nav>

      {/* Contenu principal */}
      <main
        className="flex-grow-1"
        style={{
          marginLeft: isCollapsed ? '60px' : '230px',
          transition: 'margin-left 0.3s',
          padding: '20px',
          minHeight: '100vh',
          backgroundColor: '#f8f9fa'
        }}
      ></main>
    </div>
  );
};

export default AdminNavbar;
