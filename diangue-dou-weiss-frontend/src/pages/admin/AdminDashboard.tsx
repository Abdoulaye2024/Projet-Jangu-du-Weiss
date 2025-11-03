// import React, { useState, useEffect } from 'react';
// import { statistiqueService } from '../../api/services';

// interface Stats {
//   nb_users: number;
//   nb_courses: number;
//   nb_paiements: number;
//   revenu_total: number;
// }

// export default function AdminDashboard() {
//   const [stats, setStats] = useState<Stats | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     try {
//       const response = await statistiqueService.getStats();
//       setStats(response.data);
//     } catch (error) {
//       console.error('Erreur chargement stats:', error);
//       // Données par défaut si l'API échoue
//       setStats({
//         nb_users: 0,
//         nb_courses: 0,
//         nb_paiements: 0,
//         revenu_total: 0,
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold text-gray-800 mb-6">
//         Tableau de Bord Administrateur
//       </h1>

//       {/* Statistiques */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//         <StatCard
//           title="Utilisateurs"
//           value={stats?.nb_users || 0}
//           color="blue"
//         />
//         <StatCard
//           title="Cours"
//           value={stats?.nb_courses || 0}
//           color="green"
//         />
//         <StatCard
//           title="Paiements"
//           value={stats?.nb_paiements || 0}
//           color="yellow"
//         />
//         <StatCard
//           title="Revenu Total"
//           value={`${stats?.revenu_total || 0} FCFA`}
//           color="purple"
//         />
//       </div>

//       {/* Actions rapides */}
//       <div className="bg-white p-6 rounded-lg shadow-md">
//         <h2 className="text-2xl font-bold text-gray-800 mb-4">
//           Actions Rapides
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <button className="bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700 transition-colors">
//             <span className="text-lg font-semibold">➕ Ajouter un Cours</span>
//           </button>
//           <button className="bg-green-600 text-white p-4 rounded-lg hover:bg-green-700 transition-colors">
//             <span className="text-lg font-semibold">📊 Voir les Utilisateurs</span>
//           </button>
//           <button className="bg-yellow-600 text-white p-4 rounded-lg hover:bg-yellow-700 transition-colors">
//             <span className="text-lg font-semibold">💰 Gérer les Paiements</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ✅ Composant réutilisable pour les cartes de statistiques
// interface StatCardProps {
//   title: string;
//   value: number | string;
//   color: 'blue' | 'green' | 'yellow' | 'purple';
// }

// const StatCard: React.FC<StatCardProps> = ({ title, value, color }) => {
//   const colorMap: Record<string, string> = {
//     blue: 'border-blue-500 text-blue-600',
//     green: 'border-green-500 text-green-600',
//     yellow: 'border-yellow-500 text-yellow-600',
//     purple: 'border-purple-500 text-purple-600',
//   };

//   return (
//     <div
//       className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${colorMap[color]}`}
//     >
//       <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
//       <p className={`text-3xl font-bold ${colorMap[color]}`}>{value}</p>
//     </div>
//   );
// };


// src/pages/admin/AdminDashboard.tsx
import React, { useState, useEffect } from 'react';
import { userService, courseService, paymentService } from '../../api/axiosConfig';

interface Stats {
  nb_users: number;
  nb_courses: number;
  nb_paiements: number;
  revenu_total: number;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats>({
    nb_users: 0,
    nb_courses: 0,
    nb_paiements: 0,
    revenu_total: 0
  });
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async (): Promise<void> => {
    try {
      const [usersResponse, coursesResponse, paymentsResponse] = await Promise.all([
        userService.getAll(),
        courseService.getAll(),
        paymentService.getAll()
      ]);

      const totalRevenue = paymentsResponse.data.reduce((sum: number, payment: any) => 
        sum + payment.montant, 0
      );

      setStats({
        nb_users: usersResponse.data.length,
        nb_courses: coursesResponse.data.length,
        nb_paiements: paymentsResponse.data.length,
        revenu_total: totalRevenue
      });
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-12">
          <h1 className="h2 mb-4">Tableau de Bord Administrateur</h1>
          
          {/* Statistiques */}
          <div className="row mb-5">
            <div className="col-md-3 mb-3">
              <div className="card bg-primary text-white">
                <div className="card-body">
                  <h5 className="card-title">Utilisateurs</h5>
                  <p className="card-text display-4">{stats.nb_users}</p>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="card bg-success text-white">
                <div className="card-body">
                  <h5 className="card-title">Cours</h5>
                  <p className="card-text display-4">{stats.nb_courses}</p>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="card bg-warning text-dark">
                <div className="card-body">
                  <h5 className="card-title">Paiements</h5>
                  <p className="card-text display-4">{stats.nb_paiements}</p>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="card bg-danger text-white">
                <div className="card-body">
                  <h5 className="card-title">Revenu Total</h5>
                  <p className="card-text display-4">{stats.revenu_total.toLocaleString()} FCFA</p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions rapides */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title mb-0">Actions Rapides</h3>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-4 mb-3">
                  <button className="btn btn-primary w-100 py-3">
                    <i className="bi bi-plus-circle me-2"></i>
                    Ajouter un Cours
                  </button>
                </div>
                <div className="col-md-4 mb-3">
                  <button className="btn btn-success w-100 py-3">
                    <i className="bi bi-people me-2"></i>
                    Gérer les Utilisateurs
                  </button>
                </div>
                <div className="col-md-4 mb-3">
                  <button className="btn btn-warning w-100 py-3">
                    <i className="bi bi-credit-card me-2"></i>
                    Voir les Paiements
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;