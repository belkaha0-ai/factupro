import { useState, useRef, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    FileText,
    Users,
    Package,
    ClipboardList,
    LogOut,
    ChevronLeft,
    Bell,
    Settings,
    Search,
    CheckCircle2,
    AlertCircle,
    Clock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Factures', path: '/admin/factures', icon: FileText },
    { name: 'Clients', path: '/admin/clients', icon: Users },
    { name: 'Produits', path: '/admin/produits', icon: Package },
    { name: 'Devis', path: '/admin/devis', icon: ClipboardList },
];

const DEMO_NOTIFICATIONS = [
    { id: 1, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50', title: 'Facture payée', desc: 'La facture #FAC-0012 a été payée', time: 'Il y a 5 min', read: false },
    { id: 2, icon: AlertCircle, color: 'text-rose-500', bg: 'bg-rose-50', title: 'Facture en retard', desc: 'Facture #FAC-0008 est en retard de 3 jours', time: 'Il y a 2h', read: false },
    { id: 3, icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50', title: 'Devis expirant', desc: 'Devis #DEV-0005 expire demain', time: 'Il y a 4h', read: true },
];

export default function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [showNotifications, setShowNotifications] = useState(false);
    const [notifications, setNotifications] = useState(DEMO_NOTIFICATIONS);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const notifRef = useRef(null);

    const unreadCount = notifications.filter(n => !n.read).length;

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (notifRef.current && !notifRef.current.contains(e.target)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));

    return (
        <div className="flex h-screen bg-[#f8fafc] font-sans selection:bg-indigo-100 selection:text-indigo-700">
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 premium-sidebar z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isSidebarOpen ? 'w-80' : 'w-24'}`}
            >
                <div className="h-full flex flex-col relative">
                    {/* Sidebar Toggle Button */}
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="absolute -right-4 top-10 w-9 h-9 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 transition-all z-50 border-[6px] border-[#f8fafc]"
                    >
                        <ChevronLeft size={16} className={`transition-transform duration-700 ${!isSidebarOpen && 'rotate-180'}`} />
                    </button>

                    {/* Logo Area */}
                    <div className="h-28 flex items-center px-8 border-b border-white/5">
                        <div className="flex items-center space-x-4 group cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
                            <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-[1.25rem] flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-500 ring-4 ring-white/10">
                                <Package className="text-white" size={24} />
                            </div>
                            <div className={`transition-all duration-700 ${!isSidebarOpen && 'opacity-0 -translate-x-10 pointer-events-none'}`}>
                                <h2 className="text-2xl font-black tracking-tight text-white m-0">
                                    Factu<span className="text-indigo-400">Pro</span>
                                </h2>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] -mt-1">Premium SaaS</p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 py-10 space-y-1 overflow-y-auto no-scrollbar">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}
                            >
                                <item.icon size={22} className={`shrink-0 transition-all duration-500 ${isSidebarOpen ? '' : 'mx-auto'}`} />
                                <span className={`font-bold transition-all duration-700 ${!isSidebarOpen && 'opacity-0 scale-50 pointer-events-none absolute'}`}>
                                    {item.name}
                                </span>
                            </NavLink>
                        ))}

                        {/* Settings nav item */}
                        <NavLink
                            to="/admin/settings"
                            className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : ''}`}
                        >
                            <Settings size={22} className={`shrink-0 transition-all duration-500 ${isSidebarOpen ? '' : 'mx-auto'}`} />
                            <span className={`font-bold transition-all duration-700 ${!isSidebarOpen && 'opacity-0 scale-50 pointer-events-none absolute'}`}>
                                Paramètres
                            </span>
                        </NavLink>
                    </nav>

                    {/* Footer / Account */}
                    <div className="p-6 border-t border-white/5 bg-black/5">
                        <div className={`flex items-center gap-4 ${!isSidebarOpen && 'justify-center'}`}>
                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-indigo-400 font-black text-lg overflow-hidden shrink-0 shadow-inner">
                                {user?.name?.charAt(0) || 'A'}
                            </div>
                            <div className={`transition-all duration-700 ${!isSidebarOpen && 'hidden opacity-0 scale-90'}`}>
                                <p className="text-sm font-black text-white truncate w-32 tracking-tight">{user?.name || 'Admin'}</p>
                                <p className="text-[10px] text-indigo-500/80 font-black uppercase tracking-[0.15em]">Admin Account</p>
                            </div>
                        </div>
                        <button
                            onClick={logout}
                            className="w-full flex items-center justify-center mt-6 p-4 text-slate-500 hover:bg-rose-500/10 hover:text-rose-400 rounded-2xl transition-all group font-black uppercase text-[10px] tracking-widest border border-white/5"
                        >
                            <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
                            <span className={`ml-3 ${!isSidebarOpen && 'hidden'}`}>Déconnexion</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main
                className={`flex-1 flex flex-col transition-all duration-700 min-h-screen relative overflow-x-hidden ${isSidebarOpen ? 'ml-80' : 'ml-24'}`}
            >
                {/* Background Accent Gradients */}
                <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-indigo-500/5 blur-[150px] -z-10 rounded-full animate-pulse" />
                <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-violet-500/5 blur-[150px] -z-10 rounded-full animate-pulse" style={{ animationDelay: '3s' }} />

                {/* Modern Glass Header */}
                <header className="h-28 glass-surface px-12 flex items-center justify-between border-b-none sticky top-0 z-40 bg-white/40 ring-1 ring-white/20">
                    <div className="flex items-center space-x-10">
                        <div className="relative group hidden lg:block">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="Recherche rapide (CMD + K)"
                                className="pl-14 pr-8 py-4 bg-slate-100/40 border-none rounded-3xl w-96 text-sm font-bold placeholder:text-slate-400 focus:ring-4 focus:ring-indigo-500/5 focus:bg-white/80 transition-all outline-none border border-transparent focus:border-indigo-100"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-5">
                        {/* Notifications */}
                        <div className="relative" ref={notifRef}>
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="w-14 h-14 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-white rounded-[1.5rem] transition-all relative border border-white shadow-sm shadow-slate-200/50"
                            >
                                <Bell size={22} />
                                {unreadCount > 0 && (
                                    <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white ring-4 ring-rose-500/20 animate-bounce" />
                                )}
                            </button>

                            {/* Notifications Dropdown */}
                            {showNotifications && (
                                <div className="absolute right-0 top-16 w-96 bg-white rounded-3xl shadow-2xl shadow-slate-200/80 border border-slate-100 overflow-hidden z-50">
                                    <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
                                        <div>
                                            <h4 className="font-black text-slate-900 text-sm tracking-tight">Notifications</h4>
                                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{unreadCount} non lues</p>
                                        </div>
                                        {unreadCount > 0 && (
                                            <button onClick={markAllRead} className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-800 transition-colors">
                                                Tout marquer lu
                                            </button>
                                        )}
                                    </div>
                                    <div className="divide-y divide-slate-50 max-h-80 overflow-y-auto">
                                        {notifications.map(n => (
                                            <div key={n.id} className={`flex gap-4 px-6 py-4 hover:bg-slate-50 transition-colors cursor-pointer ${!n.read ? 'bg-indigo-50/30' : ''}`}>
                                                <div className={`w-10 h-10 rounded-2xl ${n.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                                                    <n.icon size={18} className={n.color} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-black text-slate-800 text-sm">{n.title}</p>
                                                    <p className="text-slate-500 text-xs mt-0.5 truncate">{n.desc}</p>
                                                    <p className="text-[10px] text-slate-300 font-black uppercase tracking-widest mt-1">{n.time}</p>
                                                </div>
                                                {!n.read && <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 shrink-0" />}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="px-6 py-4 border-t border-slate-100">
                                        <button className="w-full text-center text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-800 transition-colors py-2">
                                            Voir toutes les notifications
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Settings button */}
                        <button
                            onClick={() => navigate('/admin/settings')}
                            className="w-14 h-14 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-white rounded-[1.5rem] transition-all border border-white shadow-sm shadow-slate-200/50"
                            title="Paramètres"
                        >
                            <Settings size={22} />
                        </button>
                    </div>
                </header>

                {/* Main Viewport */}
                <div className="flex-1 p-12 max-w-[1400px] w-full mx-auto animate-fade-in relative z-10">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
