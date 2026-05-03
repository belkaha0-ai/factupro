import { useState, useEffect } from 'react';
import {
    Plus,
    Search,
    Mail,
    Phone,
    MapPin,
    Edit,
    Trash2,
    ExternalLink,
    Users as UsersIcon,
    ArrowUpRight,
    Star,
    X,
    Save
} from 'lucide-react';
import { adminService } from '../../services/api';
import { toast } from 'react-hot-toast';

export default function AdminClients() {
    const [clients, setClients] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // Modal & Form State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [editingClient, setEditingClient] = useState(null);
    const [formData, setFormData] = useState({
        nom: '', email: '', telephone: '', adresse: ''
    });

    const fetchClients = async () => {
        setIsLoading(true);
        try {
            const response = await adminService.getClients();
            setClients(response.data.data || response.data);
        } catch (err) {
            console.error("Erreur chargement clients", err);
            toast.error("Impossible de charger les clients");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchClients();
    }, []);

    const openModal = (client = null) => {
        if (client) {
            setEditingClient(client);
            setFormData({
                nom: client.nom || '',
                email: client.email || '',
                telephone: client.telephone || '',
                adresse: client.adresse || ''
            });
        } else {
            setEditingClient(null);
            setFormData({ nom: '', email: '', telephone: '', adresse: '' });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingClient(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            if (editingClient) {
                await adminService.updateClient(editingClient.id, { ...formData, tel: formData.telephone });
                toast.success('Client modifié avec succès');
            } else {
                await adminService.createClient({ ...formData, tel: formData.telephone });
                toast.success('Client ajouté avec succès');
            }
            closeModal();
            fetchClients();
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Une erreur est survenue');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) return;

        try {
            await adminService.deleteClient(id);
            toast.success('Client supprimé avec succès');
            fetchClients();
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Impossible de supprimer ce client');
        }
    };

    const filteredClients = clients.filter(c =>
        c.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-12 pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-indigo-600/20">CRM</span>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">Gestion Clientèle</h2>
                    </div>
                    <p className="text-slate-500 font-medium">Suivez et développez votre capital client avec précision.</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="btn-premium px-10"
                >
                    <Plus size={18} className="mr-2 group-hover:rotate-90 transition-transform duration-500" />
                    Nouveau Client
                </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-8 bg-white/40 glass-surface p-8 rounded-[2.5rem] border border-white/50 shadow-sm relative overflow-hidden backdrop-blur-md">
                <div className="absolute -top-12 -right-12 p-4 opacity-[0.03] rotate-12 text-indigo-600">
                    <UsersIcon size={240} strokeWidth={1} />
                </div>
                <div className="relative flex-1 max-w-xl group w-full">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Recherche par nom, email, entreprise..."
                        className="w-full pl-14 pr-6 py-4 bg-white border border-slate-100 rounded-[2rem] text-sm font-bold focus:ring-8 focus:ring-indigo-600/5 focus:border-indigo-400 outline-none transition-all shadow-sm placeholder:text-slate-400"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center px-6 py-4 bg-indigo-600 text-white rounded-2xl shrink-0 shadow-lg shadow-indigo-600/20">
                    <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse mr-4"></div>
                    <span className="text-[10px] uppercase font-black tracking-[0.2em]">
                        {filteredClients.length} Comptes Actifs
                    </span>
                </div>
            </div>

            {isLoading ? (
                <div className="p-40 flex flex-col items-center justify-center space-y-8">
                    <div className="loader"></div>
                    <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] animate-pulse">Exploration...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-10">
                    {filteredClients.map((client) => (
                        <div key={client.id} className="glass-card p-10 group relative flex flex-col items-center text-center hover:scale-[1.02] transition-transform duration-500">
                            <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                                <button
                                    onClick={() => handleDelete(client.id)}
                                    className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                                    title="Supprimer"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>

                            <div className="w-28 h-28 rounded-[2.5rem] bg-white flex items-center justify-center border border-slate-100 group-hover:bg-indigo-600 group-hover:border-indigo-500 transition-all duration-700 shadow-xl shadow-slate-200/40 group-hover:shadow-indigo-600/40 mb-10 relative">
                                <span className="text-4xl font-black text-slate-900 group-hover:text-white transition-colors capitalize">{client.nom.charAt(0)}</span>
                                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-slate-50 group-hover:scale-110 transition-transform">
                                    <Star size={16} className="text-amber-400 fill-amber-400" />
                                </div>
                            </div>

                            <div className="space-y-3 mb-10 flex-1">
                                <h3 className="text-2xl font-black text-slate-900 tracking-tighter group-hover:text-indigo-600 transition-colors uppercase leading-none">{client.nom}</h3>
                                <div className="inline-flex px-4 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    {client.matricule_fiscal || 'PRO PARTENAIRE'}
                                </div>
                            </div>

                            <div className="w-full space-y-5 pt-10 border-t border-slate-100/50">
                                <div className="flex items-center justify-center text-xs font-bold text-slate-500 group-hover:text-slate-900 transition-colors">
                                    <Mail size={16} className="mr-4 text-indigo-400/50" />
                                    <span className="truncate max-w-[200px]">{client.email || 'Email non renseigné'}</span>
                                </div>
                                <div className="flex items-center justify-center text-xs font-bold text-slate-500 group-hover:text-slate-900 transition-colors">
                                    <Phone size={16} className="mr-4 text-indigo-400/50" />
                                    <span>{client.telephone || 'Contact indisponible'}</span>
                                </div>
                            </div>

                            <div className="mt-12 w-full flex gap-4">
                                <button
                                    onClick={() => openModal(client)}
                                    className="flex-1 py-5 bg-white hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-3xl font-black text-[10px] uppercase tracking-[0.2em] transition-all border border-slate-100 shadow-sm"
                                >
                                    Profil
                                </button>
                                <button className="w-16 h-16 bg-slate-900 text-white rounded-[1.5rem] shadow-xl shadow-slate-900/10 hover:bg-indigo-600 hover:shadow-indigo-600/30 transition-all flex items-center justify-center group/btn">
                                    <ArrowUpRight size={24} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {(!isLoading && filteredClients.length === 0) && (
                <div className="p-32 text-center bg-slate-50/10 rounded-[48px] border-4 border-dashed border-slate-100">
                    <div className="bg-white w-24 h-24 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-slate-200/50">
                        <UsersIcon size={40} className="text-slate-200" />
                    </div>
                    <h3 className="text-slate-900 font-black text-2xl tracking-tight mb-2">Réseau Inexistant</h3>
                    <p className="text-slate-400 max-w-xs mx-auto text-sm font-medium mb-10 leading-relaxed">Vos futurs collaborateurs apparaîtront ici dès leur enregistrement.</p>
                </div>
            )}

            {/* Modal for Add / Edit */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-lg overflow-hidden animate-slide-up">
                        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <h3 className="text-xl font-black text-slate-900 tracking-tight">
                                {editingClient ? 'Modifier le Client' : 'Nouveau Client'}
                            </h3>
                            <button onClick={closeModal} className="text-slate-400 hover:text-slate-600 p-2 rounded-xl transition-colors">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Nom / Entreprise *</label>
                                <input
                                    required type="text"
                                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 outline-none transition-all"
                                    value={formData.nom} onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Email *</label>
                                    <input
                                        required type="email"
                                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 outline-none transition-all"
                                        value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Téléphone</label>
                                    <input
                                        type="tel"
                                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 outline-none transition-all"
                                        value={formData.telephone} onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Adresse postale *</label>
                                <textarea
                                    required rows="3"
                                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 outline-none transition-all resize-none"
                                    value={formData.adresse} onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
                                ></textarea>
                            </div>
                            <div className="pt-4 flex items-center justify-end gap-3">
                                <button type="button" onClick={closeModal} className="px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-colors">
                                    Annuler
                                </button>
                                <button
                                    type="submit" disabled={isSubmitting}
                                    className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-900/20 hover:bg-indigo-500 transition-all flex items-center disabled:opacity-50"
                                >
                                    {isSubmitting ? <div className="loader w-4 h-4 mr-2"></div> : <Save size={16} className="mr-2" />}
                                    {editingClient ? 'Enregistrer' : 'Ajouter'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
