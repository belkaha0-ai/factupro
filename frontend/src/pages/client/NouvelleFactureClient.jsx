import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Plus,
    Trash2,
    Save,
    ChevronLeft,
    Calculator,
    Calendar as CalendarIcon,
    FileText
} from 'lucide-react';
import { clientPortalService } from '../../services/api';
import { toast } from 'react-hot-toast';

export default function NouvelleFactureClient() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        date_emission: new Date().toISOString().split('T')[0],
        date_echeance: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        remise: 0,
        notes: '',
        lignes: [
            { produit_id: '', description: '', quantite: 1, prix_unitaire: 0, tva_taux: 19 }
        ]
    });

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
            await clientPortalService.createFacture(payload);
            toast.success('Facture créée avec succès !');
            navigate('/client/mes-factures');
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || 'Erreur lors de la création.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <button
                        onClick={() => navigate('/client/mes-factures')}
                        className="p-2 border border-slate-200 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-xl transition-all shadow-sm"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Nouvelle Facture</h2>
                </div>
                <div className="hidden md:flex items-center space-x-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl font-bold text-xs uppercase tracking-widest border border-indigo-100">
                    <FileText size={14} className="mr-2" /> Édition Facture
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
                <div className="lg:col-span-2 space-y-8">
                    {/* Dates */}
                    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center">
                                    <CalendarIcon size={12} className="mr-2 text-blue-500" /> Émission
                                </label>
                                <input
                                    type="date"
                                    required
                                    className="w-full p-4 bg-slate-50 border border-transparent rounded-2xl text-sm font-semibold focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 outline-none transition-all"
                                    value={formData.date_emission}
                                    onChange={(e) => setFormData({ ...formData, date_emission: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center">
                                    <CalendarIcon size={12} className="mr-2 text-rose-500" /> Échéance
                                </label>
                                <input
                                    type="date"
                                    required
                                    className="w-full p-4 bg-slate-50 border border-transparent rounded-2xl text-sm font-semibold focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 outline-none transition-all"
                                    value={formData.date_echeance}
                                    onChange={(e) => setFormData({ ...formData, date_echeance: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Line Items */}
                    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                        <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                            <h3 className="font-black text-slate-900 uppercase text-xs tracking-widest">Articles & Services</h3>
                            <button
                                type="button"
                                onClick={handleAddLigne}
                                className="text-xs font-bold text-indigo-600 flex items-center hover:text-indigo-700 transition-colors uppercase tracking-widest"
                            >
                                <Plus size={14} className="mr-1.5" /> Ajouter une ligne
                            </button>
                        </div>

                        <div className="space-y-4">
                            {formData.lignes.map((ligne, index) => (
                                <div key={index} className="grid grid-cols-12 gap-3 items-center group">
                                    <div className="col-span-6">
                                        <input
                                            required
                                            placeholder="Description de l'article..."
                                            className="w-full p-3 bg-slate-50 border border-transparent rounded-xl text-sm font-medium focus:bg-white focus:border-indigo-400 outline-none transition-all"
                                            value={ligne.description}
                                            onChange={(e) => handleLigneChange(index, 'description', e.target.value)}
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <input
                                            type="number"
                                            required
                                            min="1"
                                            step="1"
                                            placeholder="Qté"
                                            className="w-full p-3 bg-slate-50 border border-transparent rounded-xl text-sm font-bold text-center focus:bg-white focus:border-indigo-400 outline-none transition-all"
                                            value={ligne.quantite}
                                            onChange={(e) => handleLigneChange(index, 'quantite', e.target.value)}
                                        />

                                    </div>
                                    <div className="col-span-3">
                                        <div className="relative">
                                            <input
                                                type="number"
                                                required
                                                min="0"
                                                step="1"
                                                placeholder="Prix Unit."
                                                className="w-full p-3 bg-slate-50 border border-transparent rounded-xl text-sm font-bold text-right pr-7 focus:bg-white focus:border-indigo-400 outline-none transition-all"
                                                value={ligne.prix_unitaire}
                                                onChange={(e) => handleLigneChange(index, 'prix_unitaire', e.target.value)}
                                            />
                                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs pointer-events-none">€</span>
                                        </div>
                                    </div>
                                    <div className="col-span-1 text-right">
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveLigne(index)}
                                            className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Totals Summary */}
                <div className="space-y-6">
                    <div className="bg-slate-900 p-8 rounded-[32px] text-white shadow-xl shadow-slate-200 sticky top-24">
                        <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-500 mb-8 border-b border-slate-800 pb-4">Résumé Financier</h3>

                        <div className="space-y-6">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">Sous-total</span>
                                <span className="font-black font-mono">{sousTotal.toLocaleString()} €</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">TVA (19%)</span>
                                <span className="font-black font-mono">{tva.toLocaleString()} €</span>
                            </div>
                            <div className="pt-4 border-t border-slate-800 space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Remise Totale</span>
                                    <input
                                        type="number"
                                        min="0"
                                        step="1"
                                        className="w-24 bg-slate-800 border-none rounded-lg p-2 text-right text-sm font-bold focus:ring-1 focus:ring-indigo-400 outline-none"
                                        value={formData.remise}
                                        onChange={(e) => setFormData({ ...formData, remise: e.target.value })}
                                    />

                                </div>
                                <div className="flex justify-between items-end pt-4">
                                    <span className="text-indigo-400 text-xs font-black uppercase tracking-widest">Total Net</span>
                                    <span className="text-4xl font-black font-mono text-white leading-none">{total.toLocaleString()}<span className="text-xl ml-1 text-slate-500">€</span></span>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-12 w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-indigo-900/40 hover:bg-indigo-500 hover:-translate-y-1 transition-all disabled:opacity-50 disabled:transform-none flex items-center justify-center"
                        >
                            {loading ? <div className="loader w-5 h-5 mx-auto"></div> : <><Save size={18} className="mr-3" /> Créer la facture</>}
                        </button>
                    </div>

                    <div className="p-6 bg-white border border-slate-100 rounded-2xl text-center space-y-4">
                        <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                            <Calculator size={20} className="text-slate-300" />
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed font-medium">Les taxes sont calculées automatiquement sur la base du taux standard de 19%.</p>
                    </div>
                </div>
            </form>
        </div>
    );
}
