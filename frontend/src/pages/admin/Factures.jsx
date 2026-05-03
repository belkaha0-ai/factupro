import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Plus,
    Search,
    Filter,
    Download,
    Trash2,
    Calendar,
    FileText,
    CheckCircle2,
    Clock,
    AlertCircle,
    ChevronRight,
    X
} from 'lucide-react';
import { adminService } from '../../services/api';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = [
    { value: '', label: 'Tous les statuts' },
    { value: 'brouillon', label: 'Brouillon' },
    { value: 'envoyée', label: 'Envoyée' },
    { value: 'payée', label: 'Payée' },
    { value: 'en_retard', label: 'En retard' },
    { value: 'annulée', label: 'Annulée' },
];

export default function AdminFactures() {
    const navigate = useNavigate();
    const [factures, setFactures] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [showFilter, setShowFilter] = useState(false);
    const filterRef = useRef(null);

    useEffect(() => {
        fetchFactures();
    }, []);

    const fetchFactures = async () => {
        setIsLoading(true);
        try {
            const response = await adminService.getFactures();
            const data = response.data.data || response.data;
            setFactures(data);
        } catch (err) {
            console.error("Erreur chargement factures", err);
            toast.error("Impossible de charger les factures");
        } finally {
            setIsLoading(false);
        }
    };

    const filteredFactures = factures.filter(f => {
        const matchesSearch = !searchTerm ||
            f.numero?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            f.client?.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            String(f.total).includes(searchTerm);
        const matchesStatus = !statusFilter || f.statut === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const getStatusStyle = (status) => {
        switch (status) {
            case 'payée': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'envoyée': return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'en_retard': return 'bg-rose-50 text-rose-600 border-rose-100';
            default: return 'bg-slate-50 text-slate-500 border-slate-100';
        }
    };

    const handleDelete = async (e, id) => {
        e.stopPropagation();
        if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette facture ?')) return;
        try {
            await adminService.deleteFacture(id);
            setFactures(prev => prev.filter(f => f.id !== id));
            toast.success('Facture supprimée avec succès');
        } catch (error) {
            toast.error('Impossible de supprimer la facture');
        }
    };

    const handleDownloadPdf = async (e, id, numero) => {
        e.stopPropagation();
        const toastId = toast.loading('Génération du PDF...');
        try {
            const response = await adminService.exportPdf(id);
            const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `facture-${numero}.pdf`);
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
                        <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-indigo-600/20">Flux</span>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">Gestion des Factures</h2>
                    </div>
                    <p className="text-slate-500 font-medium">Suivez et gérez l'ensemble de votre facturation client.</p>
                </div>
                <button
                    onClick={() => navigate('/admin/factures/nouvelle')}
                    className="btn-premium px-10"
                >
                    <Plus size={18} className="mr-2 group-hover:rotate-90 transition-transform duration-500" />
                    Nouvelle Facture
                </button>
            </div>

            <div className="glass-card overflow-hidden">
                <div className="px-10 py-8 border-b border-slate-100/50 flex flex-col sm:flex-row justify-between gap-8 bg-white/20">
                    <div className="relative flex-1 max-w-xl group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Recherche par n°, client, montant..."
                            className="w-full pl-14 pr-6 py-4 bg-white/50 border border-white rounded-[2rem] text-sm font-bold focus:ring-8 focus:ring-indigo-600/5 focus:border-indigo-400 outline-none transition-all placeholder:text-slate-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        {searchTerm && (
                            <button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                                <X size={16} />
                            </button>
                        )}
                    </div>
                    <div className="flex items-center gap-4 relative" ref={filterRef}>
                        <button
                            onClick={() => setShowFilter(!showFilter)}
                            className={`h-14 px-8 border text-slate-600 rounded-[2rem] transition-all flex items-center text-xs font-black uppercase tracking-widest shadow-sm ${showFilter ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white/50 border-white hover:bg-white'}`}
                        >
                            <Filter size={18} className="mr-3" /> Filtrer
                            {statusFilter && <span className="ml-2 w-2 h-2 bg-rose-500 rounded-full" />}
                        </button>
                        {showFilter && (
                            <div className="absolute top-16 right-0 bg-white rounded-2xl shadow-2xl shadow-slate-200/80 border border-slate-100 p-4 z-50 w-64 space-y-2">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 pb-1">Filtrer par statut</p>
                                {STATUS_OPTIONS.map(opt => (
                                    <button
                                        key={opt.value}
                                        onClick={() => { setStatusFilter(opt.value); setShowFilter(false); }}
                                        className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all ${statusFilter === opt.value ? 'bg-indigo-600 text-white' : 'hover:bg-slate-50 text-slate-700'}`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        )}
                        <button className="h-14 w-14 bg-white/50 border border-white text-slate-400 rounded-2xl hover:bg-white hover:text-indigo-600 transition-all flex items-center justify-center shadow-sm" title="Exporter CSV" onClick={() => {
                            const rows = [['N°', 'Client', 'Date', 'Montant', 'Statut'], ...filteredFactures.map(f => [f.numero, f.client?.nom, new Date(f.date_emission).toLocaleDateString('fr-FR'), f.total, f.statut])];
                            const csv = rows.map(r => r.join(',')).join('\n');
                            const blob = new Blob([csv], { type: 'text/csv' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a'); a.href = url; a.download = 'factures.csv'; a.click(); URL.revokeObjectURL(url);
                            toast.success('Export CSV téléchargé');
                        }}>
                            <Download size={20} />
                        </button>
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-40 flex flex-col items-center justify-center space-y-8">
                        <div className="loader"></div>
                        <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] animate-pulse">Chargement sécurisé...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto p-2">
                        <table className="premium-table w-full">
                            <thead>
                                <tr>
                                    <th>Référence / Date</th>
                                    <th>Client Bénéficiaire</th>
                                    <th>Montant Total</th>
                                    <th>Statut Flux</th>
                                    <th className="text-right">Opérations</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredFactures.map((f) => (
                                    <tr
                                        key={f.id}
                                        className="cursor-pointer"
                                        onClick={() => navigate(`/admin/factures/${f.id}`)}
                                    >
                                        <td className="py-6">
                                            <div className="flex flex-col gap-2">
                                                <span className="font-black text-slate-900 tracking-tight text-base">{f.numero}</span>
                                                <span className="text-[10px] text-slate-400 font-black flex items-center uppercase tracking-widest">
                                                    <Calendar size={12} className="mr-2 text-indigo-400/50" /> {new Date(f.date_emission).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="flex items-center gap-4">
                                                <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-900 flex items-center justify-center font-black text-sm transition-all duration-500 shadow-sm border border-white">
                                                    {f.client?.nom?.charAt(0)}
                                                </div>
                                                <span className="text-sm font-bold text-slate-700">{f.client?.nom}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <span className="text-lg font-black text-slate-900 tracking-tighter">{parseFloat(f.total).toLocaleString()} €</span>
                                        </td>
                                        <td>
                                            <span className={`inline-flex items-center px-4 py-2 rounded-full border text-[9px] font-black uppercase tracking-[0.15em] ${getStatusStyle(f.statut)}`}>
                                                {f.statut === 'payée' ? <CheckCircle2 size={12} className="mr-2" /> : <Clock size={12} className="mr-2" />}
                                                {f.statut}
                                            </span>
                                        </td>
                                        <td className="text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                                <button
                                                    onClick={(e) => handleDownloadPdf(e, f.id, f.numero)}
                                                    className="w-11 h-11 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-white rounded-xl border border-transparent hover:border-slate-100 transition-all shadow-sm"
                                                    title="Télécharger PDF"
                                                >
                                                    <Download size={18} />
                                                </button>
                                                <button
                                                    onClick={(e) => handleDelete(e, f.id)}
                                                    className="w-11 h-11 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-white rounded-xl border border-transparent hover:border-slate-100 transition-all shadow-sm"
                                                    title="Supprimer"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                                <div className="w-11 h-11 flex items-center justify-center text-indigo-500"><ChevronRight size={20} /></div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {(!isLoading && filteredFactures.length === 0) && (
                    <div className="p-40 text-center bg-white/20">
                        <div className="w-28 h-28 bg-white/50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 border border-white shadow-xl shadow-slate-200/50">
                            <FileText size={48} className="text-indigo-500" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-slate-900 font-black text-3xl tracking-tighter mb-4">
                            {factures.length === 0 ? 'Archives désertes' : 'Aucun résultat'}
                        </h3>
                        <p className="text-slate-400 max-w-sm mx-auto text-sm font-bold mb-12 uppercase tracking-widest leading-loose">
                            {factures.length === 0 ? 'Prêt à propulser votre activité vers de nouveaux sommets ?' : 'Modifiez vos critères de recherche ou de filtre.'}
                        </p>
                        {factures.length === 0 && (
                            <button
                                onClick={() => navigate('/admin/factures/nouvelle')}
                                className="btn-premium mx-auto px-12 h-16"
                            >
                                <Plus size={20} className="mr-3" /> Créer mon premier flux
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
