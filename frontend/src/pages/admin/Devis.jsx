import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Plus,
    Search,
    ClipboardList,
    RefreshCw,
    Download,
    Trash2,
    Calendar,
    CheckCircle2,
    X
} from 'lucide-react';
import { adminService } from '../../services/api';
import toast from 'react-hot-toast';

export default function AdminDevis() {
    const navigate = useNavigate();
    const [devis, setDevis] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchDevis();
    }, []);

    const fetchDevis = async () => {
        setIsLoading(true);
        try {
            const response = await adminService.getDevis();
            setDevis(response.data.data || response.data);
        } catch (err) {
            console.error("Erreur chargement devis", err);
            toast.error("Impossible de charger les devis");
        } finally {
            setIsLoading(false);
        }
    };

    const filteredDevis = devis.filter(d =>
        !searchTerm ||
        d.numero?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.client?.nom?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleConvertir = async (e, id) => {
        e.stopPropagation();
        if (!window.confirm('Convertir ce devis en facture ?')) return;
        const toastId = toast.loading('Conversion en cours...');
        try {
            await adminService.convertir(id);
            await fetchDevis();
            toast.success("Devis converti en facture avec succès !", { id: toastId });
        } catch (err) {
            toast.error("Erreur lors de la conversion", { id: toastId });
        }
    };

    const handleDelete = async (e, id) => {
        e.stopPropagation();
        if (!window.confirm('Supprimer ce devis ?')) return;
        try {
            await adminService.deleteDevis(id);
            setDevis(prev => prev.filter(d => d.id !== id));
            toast.success('Devis supprimé');
        } catch (err) {
            toast.error("Impossible de supprimer le devis");
        }
    };

    const handleDownloadPdf = async (e, id, numero) => {
        e.stopPropagation();
        const toastId = toast.loading('Génération du PDF...');
        try {
            const response = await adminService.exportDevisPdf(id);
            const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `devis-${numero}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
            toast.success('PDF téléchargé !', { id: toastId });
        } catch (error) {
            toast.error('Impossible de générer le PDF', { id: toastId });
        }
    };

    return (
        <div className="space-y-12 pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-indigo-600/20">Commerce</span>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">Gestion des Devis</h2>
                    </div>
                    <p className="text-slate-500 font-medium">Émettez des offres commerciales et convertissez-les en succès commerciaux.</p>
                </div>
                <button
                    onClick={() => navigate('/admin/devis/nouveau')}
                    className="btn-premium px-10"
                >
                    <Plus size={18} className="mr-2 group-hover:rotate-90 transition-transform duration-500" />
                    Nouveau Devis
                </button>
            </div>

            <div className="glass-card overflow-hidden">
                <div className="px-10 py-8 border-b border-slate-100/50 flex flex-col sm:flex-row justify-between gap-8 bg-white/20">
                    <div className="relative flex-1 max-w-xl group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Recherche par n°, client..."
                            className="w-full pl-14 pr-10 py-4 bg-white/50 border border-white rounded-[2rem] text-sm font-bold focus:ring-8 focus:ring-indigo-600/5 focus:border-indigo-400 outline-none transition-all placeholder:text-slate-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        {searchTerm && (
                            <button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                                <X size={16} />
                            </button>
                        )}
                    </div>
                    <div className="h-14 px-8 bg-white/50 border border-white text-indigo-700 rounded-[2rem] text-xs font-black uppercase tracking-widest flex items-center shadow-sm">
                        <ClipboardList size={18} className="mr-3 opacity-40" /> {devis.length} Devis émis
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-40 flex flex-col items-center justify-center space-y-8">
                        <div className="loader"></div>
                        <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] animate-pulse">Flux en cours...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto p-2">
                        <table className="premium-table w-full">
                            <thead>
                                <tr>
                                    <th>N° Devis</th>
                                    <th>Client / Partenaire</th>
                                    <th>Validité</th>
                                    <th>Statut flux</th>
                                    <th className="text-right">Opérations</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredDevis.map((d) => (
                                    <tr key={d.id} className="group cursor-default">
                                        <td className="py-6">
                                            <span className="font-black text-slate-900 group-hover:text-indigo-600 transition-colors uppercase text-sm tracking-tight">{d.numero}</span>
                                        </td>
                                        <td>
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center font-black text-xs group-hover:bg-indigo-600 group-hover:text-white transition-all border border-slate-100">
                                                    {d.client?.nom?.charAt(0)}
                                                </div>
                                                <span className="text-sm font-bold text-slate-700">{d.client?.nom}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                <Calendar size={14} className="mr-2 text-indigo-400/40" /> {new Date(d.date_validite).toLocaleDateString('fr-FR')}
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`inline-flex items-center px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest border shadow-sm ${d.statut === 'converti' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                                                {d.statut === 'converti' ? <CheckCircle2 size={12} className="mr-2" /> : <RefreshCw size={12} className="mr-2" />}
                                                {d.statut}
                                            </span>
                                        </td>
                                        <td className="text-right">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                                {d.statut !== 'converti' && (
                                                    <button
                                                        onClick={(e) => handleConvertir(e, d.id)}
                                                        className="h-10 px-5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 flex items-center"
                                                    >
                                                        <RefreshCw size={14} className="mr-2" /> Convertir
                                                    </button>
                                                )}
                                                <button
                                                    onClick={(e) => handleDownloadPdf(e, d.id, d.numero)}
                                                    className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-white rounded-xl border border-transparent hover:border-slate-100 transition-all shadow-sm"
                                                    title="Télécharger PDF"
                                                >
                                                    <Download size={18} />
                                                </button>
                                                <button
                                                    onClick={(e) => handleDelete(e, d.id)}
                                                    className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-white rounded-xl border border-transparent hover:border-slate-100 transition-all shadow-sm"
                                                    title="Supprimer"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {(!isLoading && filteredDevis.length === 0) && (
                    <div className="p-40 text-center bg-white/20 glass-surface">
                        <div className="w-28 h-28 bg-white/50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 border border-white shadow-xl shadow-slate-200/50 text-indigo-500">
                            <ClipboardList size={48} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-slate-900 font-black text-3xl tracking-tighter mb-4">
                            {devis.length === 0 ? 'Opportunités en attente' : 'Aucun résultat'}
                        </h3>
                        <p className="text-slate-400 max-w-sm mx-auto text-sm font-bold mb-12 uppercase tracking-widest leading-loose">
                            {devis.length === 0 ? 'Déclenchez votre prochaine vente en créant un devis personnalisé.' : 'Modifiez vos critères de recherche.'}
                        </p>
                        {devis.length === 0 && (
                            <button
                                onClick={() => navigate('/admin/devis/nouveau')}
                                className="btn-premium mx-auto px-12 h-16"
                            >
                                <Plus size={20} className="mr-3" /> Initialiser un devis
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
