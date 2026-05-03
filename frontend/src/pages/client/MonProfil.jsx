import { useState } from 'react';
import { User as UserIcon, Mail, Shield, Building, Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ClientProfile() {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-indigo-600/20">Profil</span>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">Mon Espace Pro</h2>
                    </div>
                    <p className="text-slate-500 font-medium">Gérez vos informations de compte et vos préférences de sécurité haute visibilité.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-1">
                    <div className="glass-card p-12 text-center relative overflow-hidden group">
                        <div className="absolute -top-12 -right-12 p-4 opacity-[0.03] rotate-12 text-indigo-600 transition-transform duration-700 group-hover:scale-110">
                            <UserIcon size={200} strokeWidth={1} />
                        </div>
                        <div className="w-32 h-32 bg-white text-indigo-600 rounded-[2.5rem] flex items-center justify-center text-5xl font-black mx-auto shadow-2xl shadow-indigo-600/10 overflow-hidden border-4 border-white relative z-10">
                            {user?.name?.charAt(0)}
                        </div>
                        <h3 className="mt-8 font-black text-2xl text-slate-900 uppercase tracking-tighter tracking-widest">{user?.name}</h3>
                        <div className="mt-3 inline-flex px-4 py-1.5 bg-indigo-50 border border-indigo-100 rounded-xl text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] shadow-sm">
                            {user?.role}
                        </div>

                        <button className="mt-12 w-full py-4 bg-white border border-slate-100 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-sm hover:bg-slate-50 transition-all border border-slate-100 hover:border-slate-200">
                            Changer d'avatar
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-8">
                    <div className="glass-card p-10 space-y-10 relative overflow-hidden">
                        <div className="flex items-center justify-between relative z-10">
                            <h4 className="text-lg font-black text-slate-900 uppercase tracking-widest flex items-center">
                                <UserIcon size={20} className="mr-4 text-indigo-600" /> Identité visuelle
                            </h4>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="text-xs font-black text-indigo-600 hover:text-indigo-700 uppercase tracking-widest bg-indigo-50 px-4 py-2 rounded-xl border border-indigo-100 transition-all"
                            >
                                {isEditing ? 'Annuler' : 'Modifier'}
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
                            <div className="space-y-3">
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Désignation Complète</label>
                                <input
                                    type="text"
                                    className={`w-full p-5 bg-white/50 border border-transparent rounded-[1.5rem] text-sm font-bold focus:bg-white focus:border-indigo-400 outline-none transition-all shadow-sm ${!isEditing && 'opacity-60 cursor-not-allowed border-slate-50'}`}
                                    value={user?.name}
                                    readOnly={!isEditing}
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Email de Transaction</label>
                                <div className="relative">
                                    <Mail size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300" />
                                    <input
                                        type="email"
                                        className="w-full p-5 bg-white/30 border border-slate-50 rounded-[1.5rem] text-sm font-bold text-slate-400 cursor-not-allowed shadow-inner"
                                        value={user?.email}
                                        readOnly
                                    />
                                </div>
                            </div>
                            <div className="sm:col-span-2 space-y-3">
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Structure / Partenaire</label>
                                <div className="relative">
                                    <Building size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300" />
                                    <input
                                        type="text"
                                        className={`w-full p-5 bg-white/50 border border-transparent rounded-[1.5rem] text-sm font-bold focus:bg-white focus:border-indigo-400 outline-none transition-all shadow-sm ${!isEditing && 'opacity-60 cursor-not-allowed border-slate-50'}`}
                                        placeholder="Ex: FactuPro Enterprise Cloud"
                                        readOnly={!isEditing}
                                    />
                                </div>
                            </div>
                        </div>

                        {isEditing && (
                            <button className="btn-premium w-full h-16 relative z-10">
                                <Save size={20} className="mr-3" /> Enregistrer les configurations
                            </button>
                        )}
                    </div>

                    <div className="glass-card p-10 space-y-8">
                        <h4 className="text-lg font-black text-slate-900 uppercase tracking-widest flex items-center">
                            <Shield size={20} className="mr-4 text-rose-500" /> Protocoles de Sécurité
                        </h4>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
                            <div className="space-y-1">
                                <p className="font-black text-slate-900 text-sm uppercase tracking-tight">Mot de passe de session</p>
                                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                                    <Clock size={12} /> Dernière mise à jour: 90 jours
                                </p>
                            </div>
                            <button className="px-6 py-3.5 bg-white text-slate-900 border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                                Renouveler l'accès
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
