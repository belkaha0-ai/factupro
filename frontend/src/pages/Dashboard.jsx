import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dashboardService } from '../services/api';
import {
    Users,
    FileText,
    CreditCard,
    TrendingUp,
    ArrowRight
} from 'lucide-react';

export default function Dashboard() {
    const [stats, setStats] = useState({
        totalCommandes: 0,
        chiffreAffaire: '0 €',
        clientsActifs: 0,
        facturesEnAttente: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real app we would load from API
        //  dashboardService.getStats().then(res => setStats(res.data))

        // Mocking for now to show beautiful UI
        setTimeout(() => {
            setStats({
                totalCommandes: 156,
                chiffreAffaire: '24 500 €',
                clientsActifs: 42,
                facturesEnAttente: 8
            });
            setLoading(false);
        }, 800);
    }, []);

    return (
        <div className="page-container dashboard">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Tableau de Bord</h1>
                    <p className="page-subtitle">Aperçu de votre activité professionnelle</p>
                </div>
                <div className="header-actions">
                    <Link to="/factures/nouvelle" className="btn-primary">
                        + Nouvelle Facture
                    </Link>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon bg-blue"><TrendingUp size={24} /></div>
                    <div className="stat-content">
                        <h3>Chiffre d'Affaires</h3>
                        <div className="stat-value">{loading ? '...' : stats.chiffreAffaire}</div>
                        <p className="stat-trend positive">+12% ce mois</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon bg-green"><FileText size={24} /></div>
                    <div className="stat-content">
                        <h3>Total Factures</h3>
                        <div className="stat-value">{loading ? '...' : stats.totalCommandes}</div>
                        <p className="stat-trend">+5 cette semaine</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon bg-purple"><Users size={24} /></div>
                    <div className="stat-content">
                        <h3>Clients Actifs</h3>
                        <div className="stat-value">{loading ? '...' : stats.clientsActifs}</div>
                        <p className="stat-trend">+2 nouveaux</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon bg-orange"><CreditCard size={24} /></div>
                    <div className="stat-content">
                        <h3>En attente</h3>
                        <div className="stat-value">{loading ? '...' : stats.facturesEnAttente}</div>
                        <p className="stat-trend negative">À relancer</p>
                    </div>
                </div>
            </div>

            <div className="dashboard-content">
                <div className="card full-width">
                    <div className="card-header">
                        <h2>Dernières factures</h2>
                        <Link to="/factures" className="btn-link">Voir tout <ArrowRight size={16} /></Link>
                    </div>
                    <div className="card-body">
                        {loading ? (
                            <div className="loading-state">Chargement...</div>
                        ) : (
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>N° Facture</th>
                                        <th>Client</th>
                                        <th>Date</th>
                                        <th>Montant</th>
                                        <th>Statut</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>FAC-2023-001</strong></td>
                                        <td>Entreprise Alpha</td>
                                        <td>15 Oct 2023</td>
                                        <td>1 250,00 €</td>
                                        <td><span className="badge badge-success">Payée</span></td>
                                    </tr>
                                    <tr>
                                        <td><strong>FAC-2023-002</strong></td>
                                        <td>Studio Creativ</td>
                                        <td>18 Oct 2023</td>
                                        <td>840,00 €</td>
                                        <td><span className="badge badge-warning">En attente</span></td>
                                    </tr>
                                    <tr>
                                        <td><strong>FAC-2023-003</strong></td>
                                        <td>Tech Solutions</td>
                                        <td>22 Oct 2023</td>
                                        <td>3 400,00 €</td>
                                        <td><span className="badge badge-error">En retard</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
