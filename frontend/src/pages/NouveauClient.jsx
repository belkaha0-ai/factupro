import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft } from 'lucide-react';
import { adminService } from '../services/api';

export default function NouveauClient() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        nom: '',
        contact: '',
        email: '',
        tel: '',
        adresse: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await adminService.createClient(formData);
            navigate('/clients');
        } catch (err) {
            console.error("Erreur création client", err);
            alert("Erreur lors de la création du client");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <button className="btn-link text-muted mb-2" onClick={() => navigate(-1)}>
                        <ArrowLeft size={16} /> Retour aux clients
                    </button>
                    <h1 className="page-title">Nouveau Client</h1>
                    <p className="page-subtitle">Ajouter une nouvelle entreprise ou personne à votre répertoire</p>
                </div>
            </div>

            <div className="card full-width">
                <form onSubmit={handleSubmit} className="p-xl" style={{ maxWidth: '800px' }}>

                    <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <div className="form-group mb-0">
                            <label htmlFor="nom">Nom de l'entreprise / Raison sociale *</label>
                            <input
                                type="text"
                                id="nom"
                                name="nom"
                                value={formData.nom}
                                onChange={handleChange}
                                placeholder="Ex: Tech Solutions"
                                required
                            />
                        </div>
                        <div className="form-group mb-0">
                            <label htmlFor="contact">Personne de contact</label>
                            <input
                                type="text"
                                id="contact"
                                name="contact"
                                value={formData.contact}
                                onChange={handleChange}
                                placeholder="Ex: Jean Dupont"
                            />
                        </div>
                    </div>

                    <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <div className="form-group mb-0">
                            <label htmlFor="email">Email de contact *</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="contact@entreprise.com"
                                required
                            />
                        </div>
                        <div className="form-group mb-0">
                            <label htmlFor="tel">Téléphone</label>
                            <input
                                type="tel"
                                id="tel"
                                name="tel"
                                value={formData.tel}
                                onChange={handleChange}
                                placeholder="01 23 45 67 89"
                            />
                        </div>
                    </div>

                    <div className="form-group mb-4">
                        <label htmlFor="adresse">Adresse de facturation *</label>
                        <textarea
                            id="adresse"
                            name="adresse"
                            value={formData.adresse}
                            onChange={handleChange}
                            placeholder="Numéro, Rue, Code Postal, Ville"
                            rows={3}
                            style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', outline: 'none', fontFamily: `'Inter', sans-serif`, resize: 'vertical' }}
                            required
                        ></textarea>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                        <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Annuler</button>
                        <button type="submit" className="btn-primary" disabled={isSubmitting}>
                            {isSubmitting ? <span className="spinner"></span> : <Save size={18} />} Enregistrer le client
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
