import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
    FileText,
    User as UserIcon,
    LogOut,
    ChevronDown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ClientLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-700">
            {/* Background Accent Gradients */}
            <div className="fixed top-0 right-0 w-[50%] h-[50%] bg-indigo-500/5 blur-[150px] -z-10 rounded-full animate-pulse" />
            <div className="fixed bottom-0 left-0 w-[50%] h-[50%] bg-violet-500/5 blur-[150px] -z-10 rounded-full animate-pulse" style={{ animationDelay: '3s' }} />

            {/* Navigation */}
            <nav className="glass-surface sticky top-0 z-50 bg-white/40 ring-1 ring-white/20 border-b-none h-24 flex items-center">
                <div className="max-w-[1400px] w-full mx-auto px-12">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-12">
                            <h1 className="flex items-center space-x-3 cursor-pointer group">
                                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 group-hover:scale-110 transition-transform duration-500">
                                    <FileText className="text-white" size={20} />
                                </div>
                                <div className="leading-none">
                                    <span className="text-xl font-black tracking-tight text-slate-900 block">
                                        Factu<span className="text-indigo-600">Pro</span>
                                    </span>
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Espace Client</span>
                                </div>
                            </h1>

                            <div className="hidden sm:flex items-center space-x-1 opacity-90">
                                <NavLink
                                    to="/client/mes-factures"
                                    className={({ isActive }) => `
                                        px-6 py-3 text-sm font-black rounded-2xl transition-all duration-300
                                        ${isActive ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'text-slate-500 hover:text-indigo-600 hover:bg-white'}
                                    `}
                                >
                                    Mes Factures
                                </NavLink>
                                <NavLink
                                    to="/client/mon-profil"
                                    className={({ isActive }) => `
                                        px-6 py-3 text-sm font-black rounded-2xl transition-all duration-300
                                        ${isActive ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'text-slate-500 hover:text-indigo-600 hover:bg-white'}
                                    `}
                                >
                                    Mon Profil
                                </NavLink>
                            </div>
                        </div>

                        <div className="flex items-center space-x-6">
                            <div className="flex items-center space-x-4 px-5 py-2.5 rounded-2xl bg-white/50 border border-white hover:bg-white transition-all cursor-pointer group shadow-sm shadow-slate-200/40">
                                <div className="w-9 h-9 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-sm font-black ring-2 ring-indigo-50">
                                    {user?.name?.charAt(0)}
                                </div>
                                <div className="hidden md:block">
                                    <p className="text-xs font-black text-slate-900 leading-none tracking-tight">{user?.name}</p>
                                    <p className="text-[9px] text-indigo-500/80 font-black uppercase tracking-widest mt-1">Client Pro</p>
                                </div>
                                <ChevronDown size={14} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                            </div>

                            <button
                                onClick={handleLogout}
                                className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-white border border-transparent hover:border-white rounded-2xl transition-all group"
                                title="Déconnexion"
                            >
                                <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 max-w-[1400px] w-full mx-auto px-12 py-12 animate-fade-in relative z-10">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="py-12 px-12 opacity-60">
                <div className="max-w-[1400px] w-full mx-auto flex justify-between items-center text-slate-400">
                    <p className="text-xs font-bold leading-none tracking-tight">© {new Date().getFullYear()} FactuPro. Plateforme Premium.</p>
                    <div className="flex space-x-8 text-[10px] font-black uppercase tracking-widest">
                        <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Confidentialité</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
