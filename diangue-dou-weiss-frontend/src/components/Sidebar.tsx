import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Sidebar({ admin = false }) {
  return (
    <Nav className="flex-column p-2" style={{ minHeight: '70vh' }}>
      {!admin ? (
        <>
          <Nav.Link as={Link} to="/dashboard">Tableau de bord</Nav.Link>
          <Nav.Link as={Link} to="/mes-cours">Mes Cours</Nav.Link>
          <Nav.Link as={Link} to="/calendrier">Calendrier</Nav.Link>
        </>
      ) : (
        <>
          <Nav.Link as={Link} to="/admin">Administrateur</Nav.Link>
          <Nav.Link as={Link} to="/admin/users">Utilisateurs</Nav.Link>
          <Nav.Link as={Link} to="/admin/cours">Cours</Nav.Link>
          <Nav.Link as={Link} to="/admin/quiz">Quiz</Nav.Link>
          <Nav.Link as={Link} to="/admin/paiements">Paiements</Nav.Link>
        </>
      )}
    </Nav>
  );
}
