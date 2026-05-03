import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Edit2, Trash2, Mail, Phone, MapPin, Building, ChevronRight } from 'lucide-react';
import { clientService } from '../services/api';

export default function Clients() {
    const [clients, setClients] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchClients = async () => {
            try {
                const response = await clientService.getAll();
                setClients(response.data);
            } catch (err) {
                console.error("Erreur chargement liste clients", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchClients();
    }, []);

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Répertoire Clients</h1>
                    <p className="page-subtitle">Visualisez et gérez votre base de clients</p>
                </div>
                <div className="header-actions">
                    <button className="btn-primary">
                        <Plus size={18} /> Nouveau Client
                    </button>
                </div>
            </div>

            <div className="table-toolbar">
                <div className="search-box">
                    <Search size={18} className="search-icon" />
                    <input type="text" placeholder="Rechercher un client par nom, email..." />
                </div>
            </div>

            {isLoading ? (
                <div className="loading-state">Chargement de la base clients...</div>
            ) : (
                <div className="client-grid">
                    {clients.map(client => (
                        <div key={client.id} className="client-card">
                            <div className="client-card-header">
                                <div className="client-avatar">{client.nom.charAt(0)}</div>
                                <div>
                                    <h3>{client.nom}</h3>
                                    <span className="client-contact-name"><Briefcase size={14} /> {client.contact}</span>
                                </div>
                            </div>
                            <div className="client-card-body">
                                <div className="contact-info">
                                    <Mail size={16} /> <a href={`mailto:${client.email}`}>{client.email}</a>
                                </div>
                                <div className="contact-info">
                                    <Phone size={16} /> {client.tel}
                                </div>
                            </div>
                            <div className="client-card-footer">
                                <div className="client-stats">
                                    <strong>{client.factures_count}</strong> factures associées
                                </div>
                                <Link to={`/factures?client=${client.id}`} className="btn-link text-sm">Voir factures</Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
