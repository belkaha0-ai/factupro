import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Plus,
    Search,
    Filter,
    Download,
    Send,
    MoreVertical,
    Edit,
    Trash2
} from 'lucide-react';
import { factureService } from '../services/api';

export default function Factures() {
    const [factures, setFactures] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchFactures = async () => {
            try {
                const response = await factureService.getAll();
                // Assumer que response.data est soit un tableau soit un objet paginé { data: [...] }
                const data = response.data.data || response.data;
                setFactures(data);
            } catch (err) {
                console.error("Erreur chargement factures", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchFactures();
    }, []);

    const getStatusBadge = (status) => {
        switch (status) {
            case 'payée': return <span className="badge badge-success">Payée</span>;
            case 'envoyée': return <span className="badge badge-warning">Envoyée</span>;
            case 'en_retard': return <span className="badge badge-error">En retard</span>;
            case 'brouillon': return <span className="badge badge-neutral">Brouillon</span>;
            case 'annulée': return <span className="badge badge-neutral">Annulée</span>;
            default: return <span className="badge badge-neutral">{status}</span>;
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Mes Factures</h1>
                    <p className="page-subtitle">Gérez et suivez toutes vos facturations</p>
                </div>
                <div className="header-actions">
                    <Link to="/factures/nouvelle" className="btn-primary">
                        <Plus size={18} /> Nouvelle Facture
                    </Link>
                </div>
            </div>

            <div className="card full-width">
                <div className="table-toolbar">
                    <div className="search-box">
                        <Search size={18} className="search-icon" />
                        <input type="text" placeholder="Rechercher une facture..." />
                    </div>
                    <div className="toolbar-actions">
                        <button className="btn-secondary"><Filter size={18} /> Filtrer</button>
                        <button className="btn-secondary"><Download size={18} /> Exporter</button>
                    </div>
                </div>

                {isLoading ? (
                    <div className="loading-state">Chargement des données...</div>
                ) : (
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Référence</th>
                                    <th>Client</th>
                                    <th>Date d'émission</th>
                                    <th>Montant TTC</th>
                                    <th>Statut</th>
                                    <th className="text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {factures.map((facture) => (
                                    <tr key={facture.id}>
                                        <td><strong>{facture.numero}</strong></td>
                                        <td>{facture.client?.nom}</td>
                                        <td>{new Date(facture.date_emission).toLocaleDateString('fr-FR')}</td>
                                        <td>{facture.total ? facture.total.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }) : '0,00 €'}</td>
                                        <td>{getStatusBadge(facture.statut)}</td>
                                        <td className="text-right actions-cell">
                                            <button className="action-btn" title="Télécharger PDF"><Download size={16} /></button>
                                            <button className="action-btn" title="Envoyer par email"><Send size={16} /></button>
                                            <button className="action-btn" title="Modifier"><Edit size={16} /></button>
                                            <button className="action-btn delete" title="Supprimer"><Trash2 size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
