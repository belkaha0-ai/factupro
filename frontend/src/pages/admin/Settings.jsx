import { useAuth } from '../../context/AuthContext';
import {
    Settings,
    Bell,
    User,
    ShieldCheck,
    LogOut,
    Monitor,
    Mail,
    Globe
} from 'lucide-react';

export default function AdminSettings() {
    const { user, logout } = useAuth();

    return (
        <div className="space-y-12 pb-12 max-w-4xl mx-auto">
            <div className="space-y-2">
                <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-indigo-600/20">Config</span>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">Paramètres</h2>
                </div>
                <p className="text-slate-500 font-medium">Gérez vos préférences et la configuration de votre compte.</p>
            </div>

            {/* Profile */}
            <div className="glass-card p-10 space-y-8">
                <div className="flex items-center gap-4 border-b border-slate-100/50 pb-6">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><User size={20} /></div>
                    <h3 className="font-black text-slate-900 uppercase text-xs tracking-[0.2em]">Profil & Compte</h3>
                </div>
                <div className="flex items-center gap-8">
                    <div className="w-20 h-20 rounded-[1.5rem] bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white font-black text-3xl shadow-xl shadow-indigo-500/25">
                        {user?.name?.charAt(0) || 'A'}
                    </div>
                    <div>
                        <p className="text-2xl font-black text-slate-900 tracking-tight">{user?.name}</p>
                        <p className="text-slate-400 font-bold mt-1 flex items-center gap-2"><Mail size={14} /> {user?.email}</p>
                        <span className="inline-flex items-center mt-2 px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-indigo-100">
                            <ShieldCheck size={12} className="mr-1.5" /> Administrateur
                        </span>
                    </div>
                </div>
            </div>

            {/* Notifications */}
            <div className="glass-card p-10 space-y-8">
                <div className="flex items-center gap-4 border-b border-slate-100/50 pb-6">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><Bell size={20} /></div>
                    <h3 className="font-black text-slate-900 uppercase text-xs tracking-[0.2em]">Notifications</h3>
                </div>
                {[
                    { label: 'Nouvelle facture créée', desc: 'Recevoir une alerte à chaque nouvelle facture', defaultOn: true },
                    { label: 'Facture en retard', desc: 'Alerte quand une facture dépasse l\'échéance', defaultOn: true },
                    { label: 'Devis converti', desc: 'Notification lors de la conversion d\'un devis', defaultOn: false },
                    { label: 'Résumé hebdomadaire', desc: 'Rapport d\'activité chaque lundi', defaultOn: false },
                ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-4 border-b border-slate-50 last:border-0">
                        <div>
                            <p className="font-black text-slate-800 text-sm">{item.label}</p>
                            <p className="text-slate-400 text-xs mt-0.5">{item.desc}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" defaultChecked={item.defaultOn} className="sr-only peer" />
                            <div className="w-12 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                        </label>
                    </div>
                ))}
            </div>

            {/* Appearance */}
            <div className="glass-card p-10 space-y-8">
                <div className="flex items-center gap-4 border-b border-slate-100/50 pb-6">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><Monitor size={20} /></div>
                    <h3 className="font-black text-slate-900 uppercase text-xs tracking-[0.2em]">Apparence</h3>
                </div>
                <div className="grid grid-cols-3 gap-4">
                    {['Clair', 'Sombre', 'Système'].map((theme, i) => (
                        <button key={i} className={`p-6 rounded-2xl border-2 font-black text-xs uppercase tracking-widest transition-all ${i === 0 ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-100 hover:border-slate-200 text-slate-400'}`}>
                            {theme}
                        </button>
                    ))}
                </div>
            </div>

            {/* Danger Zone */}
            <div className="glass-card p-10 space-y-6 border border-rose-100">
                <div className="flex items-center gap-4 border-b border-rose-100/50 pb-6">
                    <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center"><LogOut size={20} /></div>
                    <h3 className="font-black text-rose-500 uppercase text-xs tracking-[0.2em]">Zone de Danger</h3>
                </div>
                <button
                    onClick={logout}
                    className="h-14 px-8 border-2 border-rose-200 text-rose-500 rounded-2xl hover:bg-rose-50 transition-all font-black text-xs uppercase tracking-widest flex items-center gap-3"
                >
                    <LogOut size={18} /> Se déconnecter de tous les appareils
                </button>
            </div>
        </div>
    );
}
