// src/pages/admin/PaiementAdmin.tsx
import React, { useState, useEffect } from 'react';

interface Paiement {
  id: number;
  utilisateur: string;
  email: string;
  montant: number;
  datePaiement: string;
  statut: 'completé' | 'en attente' | 'échoué';
  methode: string;
  reference: string;
}

const PaiementAdmin: React.FC = () => {
  const [paiements, setPaiements] = useState<Paiement[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [filtreStatut, setFiltreStatut] = useState<string>('tous');

  useEffect(() => {
    chargerPaiements();
  }, []);

  const chargerPaiements = async (): Promise<void> => {
    try {
      setLoading(true);
      // Simulation de données
      const donneesPaiements: Paiement[] = [
        {
          id: 1,
          utilisateur: 'Jean Dupont',
          email: 'jean@example.com',
          montant: 49.99,
          datePaiement: '2024-01-15T10:30:00',
          statut: 'completé',
          methode: 'Carte de crédit',
          reference: 'PAY-001'
        },
        {
          id: 2,
          utilisateur: 'Marie Martin',
          email: 'marie@example.com',
          montant: 29.99,
          datePaiement: '2024-01-14T14:20:00',
          statut: 'en attente',
          methode: 'PayPal',
          reference: 'PAY-002'
        },
        {
          id: 3,
          utilisateur: 'Pierre Lambert',
          email: 'pierre@example.com',
          montant: 79.99,
          datePaiement: '2024-01-13T09:15:00',
          statut: 'échoué',
          methode: 'Carte de crédit',
          reference: 'PAY-003'
        }
      ];
      setPaiements(donneesPaiements);
    } catch (err) {
      setError('Erreur lors du chargement des paiements');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatutBadge = (statut: Paiement['statut']): string => {
    switch (statut) {
      case 'completé':
        return 'bg-success';
      case 'en attente':
        return 'bg-warning';
      case 'échoué':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  };

  const paiementsFiltres = filtreStatut === 'tous' 
    ? paiements 
    : paiements.filter(p => p.statut === filtreStatut);

  const totalRevenue = paiements
    .filter(p => p.statut === 'completé')
    .reduce((sum, p) => sum + p.montant, 0);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3">Gestion des Paiements</h1>
        <div className="d-flex align-items-center gap-3">
          <span className="text-success fw-bold">
            <i className="bi bi-currency-euro me-1"></i>
            Revenue total: {totalRevenue.toFixed(2)}€
          </span>
          <button className="btn btn-primary">
            <i className="bi bi-download me-2"></i>
            Exporter
          </button>
        </div>
      </div>

      {/* Filtres et statistiques */}
      <div className="row mb-4">
        <div className="col-md-3">
          <select 
            className="form-select"
            value={filtreStatut}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFiltreStatut(e.target.value)}
          >
            <option value="tous">Tous les statuts</option>
            <option value="completé">Completés</option>
            <option value="en attente">En attente</option>
            <option value="échoué">Échoués</option>
          </select>
        </div>
        <div className="col-md-9">
          <div className="d-flex gap-3 justify-content-end">
            <div className="text-center">
              <div className="text-success fw-bold">
                {paiements.filter(p => p.statut === 'completé').length}
              </div>
              <small className="text-muted">Completés</small>
            </div>
            <div className="text-center">
              <div className="text-warning fw-bold">
                {paiements.filter(p => p.statut === 'en attente').length}
              </div>
              <small className="text-muted">En attente</small>
            </div>
            <div className="text-center">
              <div className="text-danger fw-bold">
                {paiements.filter(p => p.statut === 'échoué').length}
              </div>
              <small className="text-muted">Échoués</small>
            </div>
          </div>
        </div>
      </div>

      {/* Tableau des paiements */}
      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead>
                <tr>
                  <th>Référence</th>
                  <th>Utilisateur</th>
                  <th>Email</th>
                  <th>Montant</th>
                  <th>Date</th>
                  <th>Méthode</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paiementsFiltres.map((paiement) => (
                  <tr key={paiement.id}>
                    <td>
                      <code>{paiement.reference}</code>
                    </td>
                    <td>{paiement.utilisateur}</td>
                    <td>{paiement.email}</td>
                    <td className="fw-bold">{paiement.montant.toFixed(2)}€</td>
                    <td>
                      {new Date(paiement.datePaiement).toLocaleDateString('fr-FR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td>
                      <span className="badge bg-info">
                        {paiement.methode}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${getStatutBadge(paiement.statut)}`}>
                        {paiement.statut}
                      </span>
                    </td>
                    <td>
                      <button 
                        className="btn btn-sm btn-outline-primary me-2"
                        title="Voir les détails"
                      >
                        <i className="bi bi-eye"></i>
                      </button>
                      <button 
                        className="btn btn-sm btn-outline-warning"
                        title="Rembourser"
                        disabled={paiement.statut !== 'completé'}
                      >
                        <i className="bi bi-arrow-clockwise"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {paiementsFiltres.length === 0 && (
            <div className="text-center py-4">
              <i className="bi bi-receipt display-4 text-muted"></i>
              <p className="text-muted mt-3">Aucun paiement trouvé</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaiementAdmin;