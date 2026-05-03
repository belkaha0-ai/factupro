import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    Download,
    Send,
    Printer,
    Trash2,
    FileText,
    Calendar,
    User as UserIcon
} from 'lucide-react';
import { adminService } from '../../services/api';
import { toast } from 'react-hot-toast';

export default function AdminFactureDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [facture, setFacture] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchFacture = async () => {
            try {
                const res = await adminService.getFacture(id);
                setFacture(res.data);
            } catch (err) {
                toast.error("Impossible de charger la facture.");
                navigate('/admin/factures');
            } finally {
                setIsLoading(false);
            }
        };
        fetchFacture();
    }, [id]);

    if (isLoading) return <div className="p-20 flex justify-center"><div className="loader"></div></div>;
    if (!facture) return null;

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                    <button onClick={() => navigate('/admin/factures')} className="p-2 border border-gray-200 rounded-xl hover:bg-white transition-all">
                        <ChevronLeft size={20} className="text-gray-400" />
                    </button>
                    <div>
                        <h2 className="text-2xl font-black text-gray-900">{facture.numero}</h2>
                        <p className="text-gray-500 text-sm">Émise le {new Date(facture.date_emission).toLocaleDateString()}</p>
                    </div>
                </div>
                <div className="flex items-center space-x-2">
                    <button className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all">
                        <Printer size={16} className="mr-2" /> Imprimer
                    </button>
                    <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
                        <Download size={16} className="mr-2" /> PDF
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                        <div className="flex justify-between border-b border-gray-50 pb-8 mb-8">
                            <div>
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Émetteur</h3>
                                <p className="font-bold text-gray-900">{facture.user?.name}</p>
                                <p className="text-sm text-gray-500">{facture.user?.email}</p>
                            </div>
                            <div className="text-right">
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Client</h3>
                                <p className="font-bold text-gray-900">{facture.client?.nom}</p>
                                <p className="text-sm text-gray-500">{facture.client?.adresse}</p>
                            </div>
                        </div>

                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-50">
                                    <th className="py-4">Désignation</th>
                                    <th className="py-4 text-center">Qté</th>
                                    <th className="py-4 text-right">P.U HT</th>
                                    <th className="py-4 text-right">Total HT</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {facture.lignes?.map((l, i) => (
                                    <tr key={i}>
                                        <td className="py-5 text-sm font-medium text-gray-700">{l.description}</td>
                                        <td className="py-5 text-sm text-center font-bold text-gray-900">{l.quantite}</td>
                                        <td className="py-5 text-sm text-right font-medium text-gray-600">{parseFloat(l.prix_unitaire).toLocaleString()} €</td>
                                        <td className="py-5 text-sm text-right font-bold text-gray-900">{(l.quantite * l.prix_unitaire).toLocaleString()} €</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-slate-900 p-8 rounded-[32px] text-white shadow-xl shadow-slate-200">
                        <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-8 border-b border-slate-800 pb-4">Résumé</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400">Sous-total HT</span>
                                <span className="font-bold">{parseFloat(facture.sous_total).toLocaleString()} €</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400">TVA (19%)</span>
                                <span className="font-bold">{parseFloat(facture.tva).toLocaleString()} €</span>
                            </div>
                            {facture.remise > 0 && (
                                <div className="flex justify-between text-sm text-rose-400">
                                    <span>Remise</span>
                                    <span className="font-bold">- {parseFloat(facture.remise).toLocaleString()} €</span>
                                </div>
                            )}
                            <div className="pt-6 border-t border-slate-800 flex justify-between items-end">
                                <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">Total TTC</span>
                                <span className="text-3xl font-black">{parseFloat(facture.total).toLocaleString()} €</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Statut de paiement</h4>
                        <div className={`p-4 rounded-xl border flex items-center justify-between ${facture.statut === 'payée' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-amber-50 border-amber-100 text-amber-700'
                            }`}>
                            <span className="text-sm font-bold uppercase tracking-wider">{facture.statut}</span>
                            <button className="text-[10px] font-black underline uppercase">Changer</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
