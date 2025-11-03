
// src/pages/admin/AdminLayout.tsx
import React, { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import AdminNavbar from './AdminNavbar';

interface AdminLayoutProps {
  children?: ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="d-flex vh-100">
      {/* Sidebar verticale */}
      <AdminNavbar />

      {/* Contenu principal */}
      <main
        className="flex-grow-1 bg-light p-4"
        style={{ minHeight: '100vh', overflowY: 'auto' }}
      >
        {children || <Outlet />}
      </main>
    </div>
  );
};

export default AdminLayout;