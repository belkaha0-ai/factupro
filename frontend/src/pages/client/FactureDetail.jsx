import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    Download,
    Printer,
    FileText,
    Calendar,
    CheckCircle2,
    Clock,
    AlertCircle
} from 'lucide-react';
import { clientPortalService } from '../../services/api';
import { toast } from 'react-hot-toast';

export default function ClientFactureDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [facture, setFacture] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchFacture = async () => {
            try {
                const res = await clientPortalService.getFacture(id);
                setFacture(res.data);
            } catch (err) {
                toast.error("Impossible d'accéder à ce document.");
                navigate('/client/mes-factures');
            } finally {
                setIsLoading(false);
            }
        };
        fetchFacture();
    }, [id]);

    if (isLoading) return <div className="p-24 flex justify-center"><div className="loader"></div></div>;
    if (!facture) return null;

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom-2 duration-500 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center space-x-5">
                    <button onClick={() => navigate('/client/mes-factures')} className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-full shadow-sm hover:bg-slate-50 transition-all">
                        <ChevronLeft size={20} className="text-slate-400" />
                    </button>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">{facture.numero}</h2>
                        <p className="text-slate-500 text-sm font-medium">Facture de services - Document officiel</p>
                    </div>
                </div>
                <div className="flex items-center space-x-3">
                    <button className="flex items-center px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
                        <Printer size={18} className="mr-2 text-slate-400" /> Imprimer
                    </button>
                    <button className="flex items-center px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all">
                        <Download size={18} className="mr-2 text-slate-400" /> Télécharger PDF
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white p-10 rounded-[32px] border border-slate-100 shadow-sm">
                        <div className="grid grid-cols-2 gap-12 border-b border-slate-50 pb-10 mb-10">
                            <div className="space-y-4">
                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Vendeur</span>
                                <div className="space-y-1">
                                    <p className="font-bold text-slate-900 text-lg">{facture.user?.name}</p>
                                    <p className="text-slate-500 text-sm">{facture.user?.email}</p>
                                </div>
                            </div>
                            <div className="space-y-4 text-right">
                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Bénéficiaire</span>
                                <div className="space-y-1">
                                    <p className="font-bold text-slate-900 text-lg">{facture.client?.nom}</p>
                                    <p className="text-slate-500 text-sm">{facture.client?.adresse}</p>
                                </div>
                            </div>
                        </div>

                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50">
                                    <th className="py-5">Désignation</th>
                                    <th className="py-5 text-center">Quantité</th>
                                    <th className="py-5 text-right">Total HT</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {facture.lignes?.map((l, i) => (
                                    <tr key={i} className="group">
                                        <td className="py-6 pr-4">
                                            <p className="font-bold text-slate-900">{l.description}</p>
                                            <p className="text-xs text-slate-400 mt-1">Prix unitaire : {parseFloat(l.prix_unitaire).toLocaleString()} €</p>
                                        </td>
                                        <td className="py-6 text-center font-black text-slate-900">
                                            {l.quantite}
                                        </td>
                                        <td className="py-6 text-right font-black text-slate-900 text-lg">
                                            {(l.quantite * l.prix_unitaire).toLocaleString()} €
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-indigo-600 p-10 rounded-[40px] text-white shadow-2xl shadow-indigo-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <FileText size={120} />
                        </div>

                        <div className="relative space-y-8">
                            <div className="space-y-1">
                                <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest">Montant Total à régler</p>
                                <h3 className="text-5xl font-black tracking-tighter">{parseFloat(facture.total).toLocaleString()}<span className="text-xl ml-1 text-indigo-300">€</span></h3>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-indigo-500/30 font-medium text-sm">
                                <div className="flex justify-between items-center">
                                    <span className="text-indigo-200">Sous-total</span>
                                    <span>{parseFloat(facture.sous_total).toLocaleString()} €</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-indigo-200">Taxes (19%)</span>
                                    <span>{parseFloat(facture.tva).toLocaleString()} €</span>
                                </div>
                            </div>

                            <div className={`flex items-center justify-center py-4 rounded-2xl font-black text-xs uppercase tracking-widest border-2 ${facture.statut === 'payée' ? 'bg-emerald-500/10 border-emerald-400 text-emerald-100' : 'bg-white text-indigo-600 border-white'
                                }`}>
                                {facture.statut === 'payée' ? <><CheckCircle2 size={16} className="mr-2" /> Document Payé</> : 'Procéder au paiement'}
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Historique</span>
                            <span className="text-xs font-bold text-slate-400">{new Date().getFullYear()}</span>
                        </div>
                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                                    <Calendar size={14} className="text-indigo-600" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-900 uppercase">Émission</p>
                                    <p className="text-xs text-slate-400 mt-0.5">{new Date(facture.date_emission).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                                    <Clock size={14} className="text-rose-600" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-900 uppercase">Échéance</p>
                                    <p className="text-xs text-slate-400 mt-0.5">{new Date(facture.date_echeance).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
