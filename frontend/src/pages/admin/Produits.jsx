import { useState, useEffect } from 'react';
import {
    Plus,
    Search,
    Package,
    MoreVertical,
    Edit,
    Trash2,
    Tag,
    Layers,
    Percent
} from 'lucide-react';
import { adminService } from '../../services/api';

export default function AdminProduits() {
    const [produits, setProduits] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchProduits = async () => {
            try {
                const response = await adminService.getProduits();
                setProduits(response.data);
            } catch (err) {
                console.error("Erreur chargement produits", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProduits();
    }, []);

    return (
        <div className="space-y-12 pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-indigo-600/20">Catalogue</span>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">Produits & Services</h2>
                    </div>
                    <p className="text-slate-500 font-medium">Gérez vos articles, tarifs et taux de TVA avec une interface haute performance.</p>
                </div>
                <button className="btn-premium px-10">
                    <Plus size={18} className="mr-2 group-hover:rotate-90 transition-transform duration-500" />
                    Ajouter un Article
                </button>
            </div>

            <div className="glass-card overflow-hidden">
                <div className="px-10 py-8 border-b border-slate-100/50 flex flex-col sm:flex-row justify-between gap-8 bg-white/20">
                    <div className="relative flex-1 max-w-xl group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Recherche par nom, référence..."
                            className="w-full pl-14 pr-6 py-4 bg-white/50 border border-white rounded-[2rem] text-sm font-bold focus:ring-8 focus:ring-indigo-600/5 focus:border-indigo-400 outline-none transition-all placeholder:text-slate-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="h-14 px-8 bg-white/50 border border-white text-indigo-700 rounded-[2rem] text-xs font-black uppercase tracking-widest flex items-center shadow-sm">
                            <Layers size={18} className="mr-3 opacity-40" /> {produits.length} Articles
                        </div>
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-40 flex flex-col items-center justify-center space-y-8">
                        <div className="loader"></div>
                        <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] animate-pulse">Synchronisation...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto p-2">
                        <table className="premium-table w-full">
                            <thead>
                                <tr>
                                    <th>Désignation</th>
                                    <th>Unité / Type</th>
                                    <th>Prix Unitaire</th>
                                    <th>Taxe (TVA)</th>
                                    <th className="text-right">Opérations</th>
                                </tr>
                            </thead>
                            <tbody>
                                {produits.map((p) => (
                                    <tr key={p.id} className="group cursor-default">
                                        <td className="py-6">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 rounded-2xl bg-white text-slate-400 flex items-center justify-center border border-slate-100 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                                    <Tag size={20} />
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="font-black text-slate-900 group-hover:text-indigo-600 transition-colors uppercase text-sm tracking-tight">{p.nom}</p>
                                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider truncate max-w-[250px]">{p.description || 'Contenu standard pro'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className="px-4 py-2 bg-slate-50 border border-slate-100 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest">
                                                {p.unite}
                                            </span>
                                        </td>
                                        <td>
                                            <span className="text-lg font-black text-slate-900 tracking-tighter">
                                                {parseFloat(p.prix_unitaire).toLocaleString()} €
                                            </span>
                                        </td>
                                        <td>
                                            <div className="flex items-center text-xs font-black text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100 w-fit">
                                                <Percent size={14} className="mr-1.5 opacity-40" /> {p.tva_taux}%
                                            </div>
                                        </td>
                                        <td className="text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                                <button className="w-11 h-11 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-white rounded-xl border border-transparent hover:border-slate-100 transition-all shadow-sm">
                                                    <Edit size={18} />
                                                </button>
                                                <button className="w-11 h-11 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-white rounded-xl border border-transparent hover:border-slate-100 transition-all shadow-sm">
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

                {(!isLoading && produits.length === 0) && (
                    <div className="p-40 text-center bg-white/20 glass-surface">
                        <div className="w-28 h-28 bg-white/50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 border border-white shadow-xl shadow-slate-200/50 text-indigo-500">
                            <Package size={48} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-slate-900 font-black text-3xl tracking-tighter mb-4">Catalogue inexploité</h3>
                        <p className="text-slate-400 max-w-sm mx-auto text-sm font-bold mb-12 uppercase tracking-widest leading-loose">Optimisez votre flux de travail en enregistrant vos produits récurrents.</p>
                        <button className="btn-premium mx-auto px-12 h-16">
                            <Plus size={20} className="mr-3" /> Initialiser le catalogue
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
