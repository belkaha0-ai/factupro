import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FileText,
    Download,
    Search,
    Calendar,
    ArrowRight,
    Clock,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';
import { clientPortalService } from '../../services/api';

export default function ClientFactures() {
    const navigate = useNavigate();
    const [factures, setFactures] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchFactures = async () => {
            try {
                const response = await clientPortalService.getMesFactures();
                setFactures(response.data.data || response.data);
            } catch (err) {
                console.error("Erreur chargement factures client", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchFactures();
    }, []);

    const getStatusInfo = (status) => {
        switch (status) {
            case 'payée': return { label: 'Payée', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle2 };
            case 'en_retard': return { label: 'En Retard', color: 'bg-rose-100 text-rose-700', icon: AlertCircle };
            case 'envoyée': return { label: 'À régler', color: 'bg-blue-100 text-blue-700', icon: Clock };
            default: return { label: status, color: 'bg-gray-100 text-gray-700', icon: FileText };
        }
    };

    return (
        <div className="space-y-12 max-w-6xl mx-auto pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-indigo-600/20">Client</span>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">Bonjour !</h2>
                    </div>
                    <p className="text-slate-500 font-medium">Retrouvez ici l'ensemble de vos documents et flux financiers.</p>
                </div>
                <div className="flex flex-wrap gap-4">
                    <button
                        onClick={() => navigate('/client/mes-factures/nouvelle')}
                        className="btn-premium px-8 h-14"
                    >
                        <FileText size={18} className="mr-3" /> Nouvelle Demande
                    </button>
                    <div className="h-14 px-6 bg-white/50 glass-surface border border-white text-indigo-700 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center shadow-sm">
                        <span className="opacity-40 mr-3">Total:</span> {factures.length} Factures
                    </div>
                </div>
            </div>

            {isLoading ? (
                <div className="py-40 flex flex-col items-center justify-center space-y-8">
                    <div className="loader"></div>
                    <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] animate-pulse">Chargement sécurisé...</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {factures.map((f) => {
                        const status = getStatusInfo(f.statut);
                        return (
                            <div key={f.id} className="glass-card p-6 md:p-8 group hover:scale-[1.01] transition-all duration-500 border-white/40">
                                <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
                                    <div className="flex items-center flex-1 gap-6">
                                        <div className={`w-16 h-16 rounded-2xl ${status.color.split(' ')[0]} flex items-center justify-center border-2 border-white shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                                            <status.icon size={28} className={status.color.split(' ')[1]} />
                                        </div>
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-3">
                                                <h3 className="font-black text-slate-900 text-xl tracking-tight group-hover:text-indigo-600 transition-colors uppercase">{f.numero}</h3>
                                                <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border shadow-sm ${status.color}`}>
                                                    {status.label}
                                                </span>
                                            </div>
                                            <div className="flex flex-wrap items-center text-[10px] font-black text-slate-400 uppercase tracking-widest gap-6">
                                                <span className="flex items-center gap-2"><Calendar size={14} className="text-indigo-400/40" /> Émise le {new Date(f.date_emission).toLocaleDateString()}</span>
                                                <span className="flex items-center gap-2 font-bold text-slate-500"><Clock size={14} className="text-rose-400/40" /> Échéance le {new Date(f.date_echeance).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex lg:flex-col items-center lg:items-end justify-between lg:justify-center border-t lg:border-t-0 pt-6 lg:pt-0 border-slate-100/50">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1 hidden lg:block">Montant Total</span>
                                        <span className="text-3xl font-black text-slate-900 tracking-tighter">{parseFloat(f.total).toLocaleString()} €</span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => navigate(`/client/mes-factures/${f.id}`)}
                                            className="flex-1 lg:flex-none h-14 px-8 bg-slate-900 text-white rounded-2xl text-[10px] uppercase font-black tracking-widest hover:bg-indigo-600 transition-all flex items-center justify-center shadow-xl shadow-slate-900/10 group-hover:shadow-indigo-600/20"
                                        >
                                            Consulter <ArrowRight size={16} className="ml-3 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                        <button className="w-14 h-14 bg-white/50 border border-white text-slate-400 hover:text-indigo-600 hover:bg-white rounded-2xl transition-all flex items-center justify-center shadow-sm" title="Télécharger PDF">
                                            <Download size={20} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {factures.length === 0 && (
                        <div className="p-40 text-center bg-white/20 glass-surface rounded-[3rem] border-2 border-dashed border-white/50">
                            <div className="w-24 h-24 bg-white/50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-xl shadow-slate-200/40">
                                <FileText size={44} className="text-indigo-300" strokeWidth={1.5} />
                            </div>
                            <h3 className="text-slate-900 font-black text-3xl tracking-tighter mb-4">Archives désertes</h3>
                            <p className="text-slate-400 max-w-sm mx-auto text-sm font-bold mb-12 uppercase tracking-widest leading-loose">Vos futurs documents apparaîtront ici dès leur génération.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
