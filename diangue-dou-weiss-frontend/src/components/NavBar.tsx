// // src/components/NavBar.tsx
// import React, { useContext, useState } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { AuthContext } from '../context/AuthContext';

// const NavBar: React.FC = () => {
//   const authContext = useContext(AuthContext);
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   if (!authContext) {
//     throw new Error('AuthContext must be used within an AuthProvider');
//   }

//   const { user, logout } = authContext;

//   const handleLogout = (): void => {
//     logout();
//     navigate('/login');
//     setIsDropdownOpen(false);
//   };

//   const isActive = (path: string): boolean => location.pathname === path;
//   const toggleDropdown = (): void => setIsDropdownOpen(!isDropdownOpen);

//   return (
//     <nav
//       className="navbar navbar-expand-lg navbar-dark shadow-sm"
//       style={{
//         background: 'linear-gradient(135deg, #e63946 0%, #1d3557 100%)',
//         width: '100%',
//         zIndex: 1030,
//         position: 'fixed',
//         top: 0,
//       }}
//     >
//       <div className="container-fluid px-3 px-md-5">
//         {/* Logo + nom de la plateforme */}
//         <Link className="navbar-brand fw-bold text-white d-flex align-items-center" to="/accueil">
//           <i className="bi bi-lightning-charge-fill me-2 text-warning"></i>
//           <span className="fs-5" style={{ letterSpacing: '1px' }}>Diang-Dou-Weiss</span>
//         </Link>

//         {/* Bouton menu mobile (collapse) */}
//         <button
//           className="navbar-toggler border-0"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#mainNavbar"
//           aria-controls="mainNavbar"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//           style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         {/* Liens et menu utilisateur */}
//         <div className="collapse navbar-collapse justify-content-between" id="mainNavbar">
//           {/* Liens de navigation */}
//           <ul className="navbar-nav me-auto mt-3 mt-lg-0">
//             <li className="nav-item">
//               <Link
//                 to="/accueil"
//                 className={`nav-link fw-semibold ${isActive('/accueil') ? 'text-warning' : 'text-white'}`}
//               >
//                 <i className="bi bi-speedometer2 me-1"></i> Accueil
//               </Link>
//             </li>
//             <li className="nav-item">
//               <Link
//                 to="/mes-cours"
//                 className={`nav-link fw-semibold ${isActive('/mes-cours') ? 'text-warning' : 'text-white'}`}
//               >
//                 <i className="bi bi-play-btn-fill me-1"></i> Mes Cours
//               </Link>
//             </li>
//             <li className="nav-item">
//               <Link
//                 to="/calendrier"
//                 className={`nav-link fw-semibold ${isActive('/calendrier') ? 'text-warning' : 'text-white'}`}
//               >
//                 <i className="bi bi-calendar-event me-1"></i> Calendrier
//               </Link>
//             </li>
//           </ul>

//           {/* Espace utilisateur */}
//           <div className="navbar-nav align-items-center">
//             {user ? (
//               <div className="nav-item dropdown text-center text-lg-start">
//                 <a
//                   className="nav-link dropdown-toggle d-flex align-items-center text-white"
//                   href="#"
//                   role="button"
//                   data-bs-toggle="dropdown"
//                   aria-expanded={isDropdownOpen}
//                   onClick={toggleDropdown}
//                 >
//                   <div
//                     className="rounded-circle d-flex align-items-center justify-content-center me-2"
//                     style={{
//                       width: '40px',
//                       height: '40px',
//                       background: '#fff',
//                       color: '#e63946',
//                       fontWeight: 600,
//                       flexShrink: 0,
//                     }}
//                   >
//                     {user.nom.charAt(0).toUpperCase()}
//                   </div>
//                   <div className="d-none d-lg-block text-start">
//                     <span className="fw-semibold">{user.nom}</span>
//                     <br />
//                     <small className="text-light opacity-75">
//                       {user.role === 'admin' ? 'Admin' : 'Étudiant'}
//                     </small>
//                   </div>
//                 </a>

//                 <ul
//                   className={`dropdown-menu dropdown-menu-end shadow ${isDropdownOpen ? 'show' : ''}`}
//                   style={{ minWidth: '230px', borderTop: '3px solid #e63946' }}
//                 >
//                   <li className="dropdown-header fw-semibold text-dark px-3">
//                     {user.nom}
//                     <br />
//                     <span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
//                       {user.role}
//                     </span>
//                   </li>

//                   <li><hr className="dropdown-divider" /></li>

//                   <li>
//                     <Link
//                       to="/profil"
//                       className="dropdown-item d-flex align-items-center"
//                       onClick={() => setIsDropdownOpen(false)}
//                     >
//                       <i className="bi bi-person-circle me-2 text-primary"></i> Mon Profil
//                     </Link>
//                   </li>

//                   <li><hr className="dropdown-divider" /></li>

//                   <li>
//                     <button
//                       onClick={handleLogout}
//                       className="dropdown-item text-danger d-flex align-items-center"
//                     >
//                       <i className="bi bi-box-arrow-right me-2"></i> Déconnexion
//                     </button>
//                   </li>
//                 </ul>
//               </div>
//             ) : (
//               <Link to="/login" className="btn btn-outline-light btn-sm">
//                 Connexion
//               </Link>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default NavBar;

// page different

// src/components/NavBar.tsx
import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const NavBar: React.FC = () => {
  const authContext = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  if (!authContext) {
    throw new Error('AuthContext must be used within an AuthProvider');
  }

  const { user, logout } = authContext;

  const handleLogout = (): void => {
    logout();
    navigate('/login');
    setIsDropdownOpen(false);
  };

  const isActive = (path: string): boolean => location.pathname === path;
  const toggleDropdown = (): void => setIsDropdownOpen(!isDropdownOpen);

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow-sm"
      style={{
        background: 'linear-gradient(135deg, #e63946 0%, #1d3557 100%)',
        width: '100%',
        zIndex: 1030,
        position: 'fixed',
        top: 0,
      }}
    >
      <div className="container-fluid px-3 px-md-5">
        {/* ✅ Logo + nom de la plateforme */}
        <Link className="navbar-brand fw-bold text-white d-flex align-items-center" to="/accueil">
          <i className="bi bi-lightning-charge-fill me-2 text-warning"></i>
          <span className="fs-5" style={{ letterSpacing: '1px' }}>Diang-Dou-Weiss</span>
        </Link>

        {/* ✅ Bouton menu mobile (collapse) */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{
            backgroundColor: 'rgba(255,255,255,0.2)',
          }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* ✅ Liens et menu utilisateur */}
        <div className="collapse navbar-collapse justify-content-between" id="mainNavbar">
          {/* Liens de navigation */}
          <ul className="navbar-nav me-auto mt-3 mt-lg-0">
            <li className="nav-item">
              <Link
                to="/accueil"
                className={`nav-link fw-semibold ${
                  isActive('/accueil') ? 'text-warning' : 'text-white'
                }`}
              >
                <i className="bi bi-speedometer2 me-1"></i> Accueil
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/mes-cours"
                className={`nav-link fw-semibold ${
                  isActive('/mes-cours') ? 'text-warning' : 'text-white'
                }`}
              >
                <i className="bi bi-play-btn-fill me-1"></i> Mes Cours
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/calendrier"
                className={`nav-link fw-semibold ${
                  isActive('/calendrier') ? 'text-warning' : 'text-white'
                }`}
              >
                <i className="bi bi-calendar-event me-1"></i> Calendrier
              </Link>
            </li>
          </ul>

          {/* Espace utilisateur */}
          <div className="navbar-nav align-items-center">
            {user ? (
              <div className="nav-item dropdown text-center text-lg-start">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center text-white"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded={isDropdownOpen}
                  onClick={toggleDropdown}
                >
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center me-2"
                    style={{
                      width: '40px',
                      height: '40px',
                      background: '#fff',
                      color: '#e63946',
                      fontWeight: 600,
                      flexShrink: 0,
                    }}
                  >
                    {user.nom.charAt(0).toUpperCase()}
                  </div>
                  <div className="d-none d-lg-block text-start">
                    <span className="fw-semibold">{user.nom}</span>
                    <br />
                    <small className="text-light opacity-75">
                      {user.role === 'admin' ? 'Admin' : 'Étudiant'}
                    </small>
                  </div>
                </a>

                <ul
                  className={`dropdown-menu dropdown-menu-end shadow ${isDropdownOpen ? 'show' : ''}`}
                  style={{
                    minWidth: '230px',
                    borderTop: '3px solid #e63946',
                  }}
                >
                  <li className="dropdown-header fw-semibold text-dark px-3">
                    {user.nom}
                    <br />
                    <span
                      className={`badge ${
                        user.role === 'admin' ? 'bg-danger' : 'bg-primary'
                      }`}
                    >
                      {user.role}
                    </span>
                  </li>

                  <li><hr className="dropdown-divider" /></li>

                  <li>
                    <Link
                      to="/profil"
                      className="dropdown-item d-flex align-items-center"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <i className="bi bi-person-circle me-2 text-primary"></i> Mon Profil
                    </Link>
                  </li>

                  {user.role === 'admin' && (
                    <>
                      <li>
                        <Link
                          to="/admin/dashboard"
                          className="dropdown-item d-flex align-items-center"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <i className="bi bi-shield-lock me-2 text-danger"></i> Administration
                        </Link>
                      </li>
                    </>
                  )}

                  <li><hr className="dropdown-divider" /></li>

                  <li>
                    <button
                      onClick={handleLogout}
                      className="dropdown-item text-danger d-flex align-items-center"
                    >
                      <i className="bi bi-box-arrow-right me-2"></i> Déconnexion
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <Link to="/login" className="btn btn-outline-light btn-sm">
                Connexion
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;




