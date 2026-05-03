import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Plus,
    Trash2,
    Save,
    ChevronLeft,
    Calculator,
    Calendar as CalendarIcon,
    User as UserIcon,
    FileText
} from 'lucide-react';
import { adminService } from '../../services/api';
import { toast } from 'react-hot-toast';

export default function NouvelleFacture() {
    const navigate = useNavigate();
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        client_id: '',
        date_emission: new Date().toISOString().split('T')[0],
        date_echeance: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        remise: 0,
        notes: '',
        lignes: [
            { produit_id: '', description: '', quantite: 1, prix_unitaire: 0, tva_taux: 19 }
        ]
    });

    useEffect(() => {
        adminService.getClients().then(res => setClients(res.data.data || res.data));
    }, []);

    const handleAddLigne = () => {
        setFormData({
            ...formData,
            lignes: [...formData.lignes, { produit_id: '', description: '', quantite: 1, prix_unitaire: 0, tva_taux: 19 }]
        });
    };

    const handleRemoveLigne = (index) => {
        if (formData.lignes.length > 1) {
            const newLignes = formData.lignes.filter((_, i) => i !== index);
            setFormData({ ...formData, lignes: newLignes });
        }
    };

    const handleLigneChange = (index, field, value) => {
        const newLignes = [...formData.lignes];
        newLignes[index][field] = value;
        setFormData({ ...formData, lignes: newLignes });
    };

    const calculateTotals = () => {
        const sousTotal = formData.lignes.reduce((acc, l) => acc + (parseInt(l.quantite || 0, 10) * parseInt(l.prix_unitaire || 0, 10)), 0);
        const tva = sousTotal * 0.19;
        const total = sousTotal + tva - parseInt(formData.remise || 0, 10);
        return { sousTotal, tva, total };
    };

    const { sousTotal, tva, total } = calculateTotals();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const payload = {
            ...formData,
            remise: parseInt(formData.remise || 0, 10),
            lignes: formData.lignes.map(l => ({
                description: l.description,
                quantite: parseInt(l.quantite || 1, 10),
                prix_unitaire: parseInt(l.prix_unitaire || 0, 10),
                tva_taux: l.tva_taux
                // Omitting produit_id to avoid validation errors if it's empty
            }))
        };

        try {
            await adminService.createFacture(payload);
            toast.success('Facture créée avec succès !');
            navigate('/admin/factures');
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || 'Erreur lors de la création.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="flex items-center gap-6">
                    <button
                        onClick={() => navigate('/admin/factures')}
                        className="w-14 h-14 flex items-center justify-center bg-white/50 border border-white text-slate-400 hover:text-indigo-600 hover:bg-white rounded-2xl transition-all shadow-sm group"
                    >
                        <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-indigo-600/20">Éditeur</span>
                            <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">Nouvelle Facture</h2>
                        </div>
                        <p className="text-slate-500 font-medium">Configurez votre document commercial avec précision et rapidité.</p>
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-3 h-14 px-6 bg-white/50 border border-white text-indigo-700 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-sm">
                    <FileText size={16} className="opacity-40" /> Mode Premium Assisté
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-8 space-y-12">
                    {/* Client & Dates */}
                    <div className="glass-card p-10 space-y-10 relative overflow-hidden">
                        <div className="flex items-center gap-4 border-b border-slate-100/50 pb-6">
                            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                                <UserIcon size={20} />
                            </div>
                            <h3 className="font-black text-slate-900 uppercase text-xs tracking-[0.2em]">Destinataire & Chronologie</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-3">
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Sélection du Partenaire</label>
                                <div className="relative group">
                                    <select
                                        required
                                        className="w-full p-5 bg-white/50 border border-white rounded-[1.5rem] text-sm font-bold focus:bg-white focus:border-indigo-400 focus:ring-8 focus:ring-indigo-600/5 outline-none transition-all appearance-none cursor-pointer"
                                        value={formData.client_id}
                                        onChange={(e) => setFormData({ ...formData, client_id: e.target.value })}
                                    >
                                        <option value="">Choisir un client...</option>
                                        {clients.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
                                    </select>
                                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-indigo-600 transition-colors">
                                        <Plus size={16} />
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Émission</label>
                                    <input
                                        type="date"
                                        required
                                        className="w-full p-5 bg-white/50 border border-white rounded-[1.5rem] text-sm font-bold focus:bg-white focus:border-indigo-400 outline-none transition-all"
                                        value={formData.date_emission}
                                        onChange={(e) => setFormData({ ...formData, date_emission: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Échéance</label>
                                    <input
                                        type="date"
                                        required
                                        className="w-full p-5 bg-white/50 border border-white rounded-[1.5rem] text-sm font-bold focus:bg-white focus:border-indigo-400 outline-none transition-all"
                                        value={formData.date_echeance}
                                        onChange={(e) => setFormData({ ...formData, date_echeance: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Line Items */}
                    <div className="glass-card p-10 space-y-8">
                        <div className="flex items-center justify-between border-b border-slate-100/50 pb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                                    <FileText size={20} />
                                </div>
                                <h3 className="font-black text-slate-900 uppercase text-xs tracking-[0.2em]">Flux d'articles</h3>
                            </div>
                            <button
                                type="button"
                                onClick={handleAddLigne}
                                className="h-10 px-6 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center hover:bg-indigo-600 hover:text-white transition-all shadow-sm border border-indigo-100"
                            >
                                <Plus size={14} className="mr-2" /> Ajouter une ligne
                            </button>
                        </div>

                        <div className="space-y-6">
                            {formData.lignes.map((ligne, index) => (
                                <div key={index} className="grid grid-cols-12 gap-4 items-center group animate-in slide-in-from-left-4 duration-300">
                                    <div className="col-span-12 md:col-span-6">
                                        <input
                                            placeholder="Description haute précision de l'article..."
                                            className="w-full p-5 bg-white/50 border border-white rounded-[1.5rem] text-sm font-bold focus:bg-white focus:border-indigo-400 outline-none transition-all shadow-sm"
                                            value={ligne.description}
                                            onChange={(e) => handleLigneChange(index, 'description', e.target.value)}
                                        />
                                    </div>
                                    <div className="col-span-4 md:col-span-2">
                                        <div className="relative">
                                            <input
                                                type="number"
                                                min="1"
                                                className="w-full p-5 bg-white/50 border border-white rounded-[1.5rem] text-sm font-black text-center focus:bg-white focus:border-indigo-400 outline-none transition-all shadow-sm"
                                                value={ligne.quantite}
                                                onChange={(e) => handleLigneChange(index, 'quantite', e.target.value)}
                                            />
                                            <span className="absolute left-3 top-1 text-[9px] font-black uppercase text-slate-300">Qté</span>
                                        </div>
                                    </div>
                                    <div className="col-span-6 md:col-span-3">
                                        <div className="relative">
                                            <input
                                                type="number"
                                                min="0"
                                                className="w-full p-5 bg-white/50 border border-white rounded-[1.5rem] text-sm font-black text-right pr-10 focus:bg-white focus:border-indigo-400 outline-none transition-all shadow-sm"
                                                value={ligne.prix_unitaire}
                                                onChange={(e) => handleLigneChange(index, 'prix_unitaire', e.target.value)}
                                            />
                                            <span className="absolute left-3 top-1 text-[9px] font-black uppercase text-slate-300">P.U (€)</span>
                                            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 font-black text-sm pointer-events-none">€</span>
                                        </div>
                                    </div>
                                    <div className="col-span-2 md:col-span-1 text-center">
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveLigne(index)}
                                            className="w-12 h-12 flex items-center justify-center text-slate-200 hover:text-rose-500 hover:bg-white rounded-2xl border border-transparent hover:border-slate-100 transition-all"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Totals Summary */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="glass-card bg-slate-900 border-slate-800 p-10 text-white shadow-2xl shadow-indigo-900/10 sticky top-12 overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-[0.05] text-indigo-400">
                            <Calculator size={120} strokeWidth={1} />
                        </div>

                        <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-10 border-b border-slate-800 pb-6 relative z-10">Résumé Analytique</h3>

                        <div className="space-y-8 relative z-10">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Base Imposable</span>
                                <span className="font-black text-lg tracking-tighter">{sousTotal.toLocaleString()} €</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Flux TVA (19%)</span>
                                <span className="font-black text-lg tracking-tighter">{tva.toLocaleString()} €</span>
                            </div>
                            <div className="pt-8 border-t border-slate-800 space-y-6">
                                <div className="space-y-3">
                                    <label className="block text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Déduction Commerciale (€)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        className="w-full bg-slate-800/50 border border-slate-800 rounded-2xl p-5 text-right text-xl font-black text-indigo-400 focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                                        value={formData.remise}
                                        onChange={(e) => setFormData({ ...formData, remise: e.target.value })}
                                    />
                                </div>
                                <div className="pt-6 flex flex-col gap-2">
                                    <span className="text-indigo-500 text-[10px] font-black uppercase tracking-[0.3em] ml-1">Engagement Total</span>
                                    <div className="text-6xl font-black tracking-tighter flex items-end">
                                        {total.toLocaleString()} <span className="text-3xl ml-3 text-slate-600 font-medium mb-1.5">€</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-12 w-full h-20 bg-indigo-600 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center group relative z-10"
                        >
                            {loading ? <div className="loader border-white"></div> : <><Save size={20} className="mr-3 group-hover:rotate-12 transition-transform" /> Émettre le Document</>}
                        </button>
                    </div>

                    <div className="p-8 bg-indigo-50/50 border border-indigo-100 rounded-[2.5rem] flex flex-col items-center gap-4 text-center">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                            <Calculator size={24} className="text-indigo-400" />
                        </div>
                        <p className="text-[10px] text-indigo-600/60 leading-relaxed font-black uppercase tracking-widest">Calcul automatique des flux fiscaux basé sur le référentiel TVA 19%.</p>
                    </div>
                </div>
            </form>
        </div>
    );
}
