import { useState, useEffect } from 'react';
import {
    TrendingUp,
    Send,
    AlertCircle,
    Users,
    ArrowUpRight,
    ArrowDownRight,
    MoreHorizontal,
    ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { adminService } from '../../services/api';

const StatCard = ({ title, value, icon: Icon, trend, color }) => (
    <div className="stat-card">
        <div className="flex justify-between items-start z-10">
            <div className={`p-4 rounded-2xl ${color} bg-opacity-10 text-${color.split('-')[1]}-600 ring-1 ring-${color.split('-')[1]}-200/50`}>
                <Icon size={24} />
            </div>
            {trend && (
                <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black ${trend > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                    {trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {Math.abs(trend)}%
                </span>
            )}
        </div>
        <div className="mt-4 z-10">
            <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">{title}</p>
            <h3 className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{value}</h3>
        </div>
    </div>
);

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [recentFactures, setRecentFactures] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, facturesRes] = await Promise.all([
                    adminService.getStats(),
                    adminService.getFactures({ limit: 5 })
                ]);
                setStats(statsRes.data);
                setRecentFactures(facturesRes.data.data || facturesRes.data);
            } catch (err) {
                console.error("Error fetching dashboard data", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    if (isLoading) return <div className="flex items-center justify-center h-96"><div className="loader"></div></div>;

    return (
        <div className="space-y-12 pb-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-indigo-600/20">Aperçu</span>
                        <h2 className="text-4xl font-black tracking-tighter text-slate-900 m-0">Tableau de Bord</h2>
                    </div>
                    <p className="text-slate-500 font-medium">Gérez votre activité avec précision et élégance.</p>
                </div>
                <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-[0.15em] bg-white/50 px-5 py-3 rounded-2xl border border-white/50 shadow-sm">
                    <TrendingUp size={14} className="text-indigo-500" />
                    Mise à jour : {new Date().toLocaleDateString('fr-FR')}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <StatCard
                    title="Chiffre d'Affaires"
                    value={`${stats?.chiffre_affaires?.toLocaleString() || 0} €`}
                    icon={TrendingUp}
                    trend={12}
                    color="bg-indigo-500"
                />
                <StatCard
                    title="Factures Envoyées"
                    value={stats?.factures_envoyees || 0}
                    icon={Send}
                    trend={8}
                    color="bg-blue-500"
                />
                <StatCard
                    title="Factures en Retard"
                    value={stats?.factures_en_retard || 0}
                    icon={AlertCircle}
                    trend={-5}
                    color="bg-rose-500"
                />
                <StatCard
                    title="Clients Actifs"
                    value={stats?.total_clients || 0}
                    icon={Users}
                    trend={3}
                    color="bg-amber-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Recent Invoices */}
                <div className="lg:col-span-2 glass-card overflow-hidden flex flex-col">
                    <div className="p-10 border-b border-slate-100/50 flex justify-between items-center bg-white/20">
                        <div>
                            <h3 className="font-black text-xl text-slate-900 tracking-tight">Factures Récentes</h3>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Dernières transactions</p>
                        </div>
                        <button
                            onClick={() => navigate('/admin/factures')}
                            className="px-6 py-3 bg-white text-indigo-600 text-xs font-black uppercase tracking-widest rounded-xl shadow-sm border border-slate-100 hover:shadow-md hover:translate-x-1 transition-all flex items-center gap-2 group"
                        >
                            Voir tout
                            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                    <div className="overflow-x-auto p-2">
                        <table className="premium-table w-full">
                            <thead>
                                <tr>
                                    <th>Référence</th>
                                    <th>Client</th>
                                    <th>Montant</th>
                                    <th>Statut</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentFactures.map((f) => (
                                    <tr
                                        key={f.id}
                                        className="cursor-pointer"
                                        onClick={() => navigate(`/admin/factures/${f.id}`)}
                                    >
                                        <td>
                                            <span className="px-3 py-1.5 bg-slate-100 rounded-lg text-slate-900">{f.numero}</span>
                                        </td>
                                        <td>{f.client?.nom}</td>
                                        <td>{f.total?.toLocaleString()} €</td>
                                        <td>
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${f.statut === 'payée' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                f.statut === 'en_retard' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                                                    'bg-indigo-50 text-indigo-600 border-indigo-100'
                                                }`}>
                                                {f.statut}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Side Panels */}
                <div className="flex flex-col gap-8">
                    <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-indigo-200/20 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-700" />

                        <div className="relative z-10">
                            <h3 className="font-black text-2xl tracking-tight">Action Rapide</h3>
                            <p className="text-slate-400 font-bold text-sm mt-2">Prêt à facturer ? Commencez dès maintenant.</p>

                            <button className="btn-premium w-full mt-10 hover:shadow-indigo-500/40">
                                Nouvelle Facture
                            </button>
                        </div>
                    </div>

                    <div className="glass-card p-10">
                        <h3 className="font-black text-xl text-slate-900 tracking-tight mb-8">Performances</h3>
                        <div className="space-y-8">
                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest">
                                    <span className="text-slate-400">Factures Payées</span>
                                    <span className="text-emerald-500">75%</span>
                                </div>
                                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5">
                                    <div className="bg-emerald-500 h-full rounded-full w-3/4 shadow-sm shadow-emerald-500/30"></div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest">
                                    <span className="text-slate-400">Objectif Mensuel</span>
                                    <span className="text-indigo-600">62%</span>
                                </div>
                                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5">
                                    <div className="bg-indigo-600 h-full rounded-full w-[62%] shadow-sm shadow-indigo-600/30"></div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 pt-8 border-t border-slate-100 flex items-center justify-between">
                            <div className="flex -space-x-3">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-10 h-10 rounded-xl bg-slate-200 border-4 border-white flex items-center justify-center text-[10px] font-black">
                                        C{i}
                                    </div>
                                ))}
                            </div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">+12 Clients</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
