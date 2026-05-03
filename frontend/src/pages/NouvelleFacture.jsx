import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { clientService, factureService } from '../services/api';

export default function NouvelleFacture() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        clientId: '',
        dateEmission: new Date().toISOString().split('T')[0],
        dateEcheance: '',
        notes: '',
    });

    const [lignes, setLignes] = useState([
        { id: 1, description: '', quantite: 1, prixUnitaire: 0 }
    ]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [clients, setClients] = useState([]);

    useEffect(() => {
        const fetchClients = async () => {
            try {
                const response = await clientService.getAll();
                setClients(response.data);
            } catch (err) {
                console.error("Erreur chargement clients", err);
            }
        };
        fetchClients();
    }, []);

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleLigneChange = (id, field, value) => {
        setLignes(lignes.map(l => l.id === id ? { ...l, [field]: value } : l));
    };

    const addLigne = () => {
        setLignes([...lignes, { id: Date.now(), description: '', quantite: 1, prixUnitaire: 0 }]);
    };

    const removeLigne = (id) => {
        if (lignes.length > 1) {
            setLignes(lignes.filter(l => l.id !== id));
        }
    };

    const sousTotal = useMemo(() => {
        return lignes.reduce((sum, ligne) => sum + (Number(ligne.quantite) * Number(ligne.prixUnitaire)), 0);
    }, [lignes]);

    const tva = sousTotal * 0.20; // 20% TVA
    const total = sousTotal + tva;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const payload = {
                client_id: formData.clientId,
                date_emission: formData.dateEmission,
                date_echeance: formData.dateEcheance,
                notes: formData.notes,
                lignes: lignes.map(l => ({
                    description: l.description,
                    quantite: Number(l.quantite),
                    prix_unitaire: Number(l.prixUnitaire),
                    tva_taux: 20
                }))
            };

            await factureService.create(payload);
            navigate('/factures');
        } catch (err) {
            console.error("Erreur création facture", err);
            alert("Erreur lors de la création de la facture");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <button className="btn-link text-muted mb-2" onClick={() => navigate(-1)}>
                        <ArrowLeft size={16} /> Retour aux factures
                    </button>
                    <h1 className="page-title">Nouvelle Facture</h1>
                    <p className="page-subtitle">Créer et envoyer une nouvelle facture</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="card full-width mb-4">
                    <div className="card-header pb-0 border-0">
                        <h3>Informations Générales</h3>
                    </div>
                    <div className="p-xl grid-2-col" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr)', gap: '1.5rem', paddingTop: '1rem' }}>

                        <div className="form-group mb-0">
                            <label htmlFor="clientId">Client *</label>
                            <select
                                id="clientId"
                                name="clientId"
                                value={formData.clientId}
                                onChange={handleFormChange}
                                required
                                style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', outline: 'none', backgroundColor: 'var(--surface-color)', cursor: 'pointer' }}
                            >
                                <option value="">Sélectionner un client...</option>
                                {clients.map(c => (
                                    <option key={c.id} value={c.id}>{c.nom}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group mb-0">
                            <label htmlFor="dateEmission">Date d'émission *</label>
                            <input
                                type="date"
                                id="dateEmission"
                                name="dateEmission"
                                value={formData.dateEmission}
                                onChange={handleFormChange}
                                required
                                style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', outline: 'none' }}
                            />
                        </div>

                        <div className="form-group mb-0">
                            <label htmlFor="dateEcheance">Date d'échéance *</label>
                            <input
                                type="date"
                                id="dateEcheance"
                                name="dateEcheance"
                                value={formData.dateEcheance}
                                onChange={handleFormChange}
                                required
                                style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', outline: 'none' }}
                            />
                        </div>
                    </div>
                </div>

                <div className="card full-width mb-4">
                    <div className="card-header border-0 pb-0 flex-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3>Lignes de facturation</h3>
                    </div>
                    <div className="p-xl" style={{ paddingTop: '1rem' }}>

                        <div className="table-responsive" style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr>
                                        <th style={{ textAlign: 'left', padding: '0.75rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', width: '50%' }}>Description</th>
                                        <th style={{ textAlign: 'right', padding: '0.75rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', width: '15%' }}>Qté</th>
                                        <th style={{ textAlign: 'right', padding: '0.75rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', width: '15%' }}>Prix Unit. (€)</th>
                                        <th style={{ textAlign: 'right', padding: '0.75rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', width: '15%' }}>Total HT (€)</th>
                                        <th style={{ width: '5%' }}></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {lignes.map((ligne, index) => (
                                        <tr key={ligne.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                            <td style={{ padding: '0.75rem' }}>
                                                <input
                                                    type="text"
                                                    value={ligne.description}
                                                    onChange={(e) => handleLigneChange(ligne.id, 'description', e.target.value)}
                                                    placeholder="Description de l'article ou du service"
                                                    required
                                                    style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', outline: 'none' }}
                                                />
                                            </td>
                                            <td style={{ padding: '0.75rem' }}>
                                                <input
                                                    type="number"
                                                    min="0.01" step="0.01"
                                                    value={ligne.quantite}
                                                    onChange={(e) => handleLigneChange(ligne.id, 'quantite', e.target.value)}
                                                    required
                                                    style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', outline: 'none', textAlign: 'right' }}
                                                />
                                            </td>
                                            <td style={{ padding: '0.75rem' }}>
                                                <input
                                                    type="number"
                                                    min="0" step="0.01"
                                                    value={ligne.prixUnitaire}
                                                    onChange={(e) => handleLigneChange(ligne.id, 'prixUnitaire', e.target.value)}
                                                    required
                                                    style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', outline: 'none', textAlign: 'right' }}
                                                />
                                            </td>
                                            <td style={{ padding: '0.75rem', textAlign: 'right', fontWeight: '500' }}>
                                                {(Number(ligne.quantite) * Number(ligne.prixUnitaire)).toFixed(2)}
                                            </td>
                                            <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                                                <button
                                                    type="button"
                                                    onClick={() => removeLigne(ligne.id)}
                                                    className={`action-btn ${lignes.length === 1 ? 'text-muted' : 'delete'}`}
                                                    disabled={lignes.length === 1}
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <button type="button" className="btn-secondary text-sm" onClick={addLigne}>
                            <Plus size={16} /> Ajouter une ligne
                        </button>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
                            <div style={{ width: '300px', backgroundColor: 'var(--surface-hover)', padding: '1.5rem', borderRadius: 'var(--radius)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span className="text-muted">Total HT</span>
                                    <span style={{ fontWeight: '500' }}>{sousTotal.toFixed(2)} €</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span className="text-muted">TVA (20%)</span>
                                    <span>{tva.toFixed(2)} €</span>
                                </div>
                                <div style={{ height: '1px', backgroundColor: 'var(--border)', margin: '1rem 0' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem' }}>
                                    <span style={{ fontWeight: '600' }}>Total TTC</span>
                                    <span style={{ fontWeight: '700', color: 'var(--primary)' }}>{total.toFixed(2)} €</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem', marginBottom: '3rem' }}>
                    <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Annuler</button>
                    <button type="submit" className="btn-primary" disabled={isSubmitting}>
                        {isSubmitting ? <span className="spinner"></span> : <Save size={18} />} Créer la facture
                    </button>
                </div>

            </form>
        </div>
    );
}
