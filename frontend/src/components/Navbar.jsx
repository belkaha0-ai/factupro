import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    Home,
    FileText,
    Users,
    Settings,
    LogOut,
    Bell,
    Search
} from 'lucide-react';

export default function Navbar() {
    const { user, logout, isAdmin } = useAuth();
    const location = useLocation();

    const navLinks = [
        { name: 'Dashboard', path: '/', icon: <Home size={20} /> },
        { name: 'Factures', path: '/factures', icon: <FileText size={20} /> },
        { name: 'Clients', path: '/clients', icon: <Users size={20} /> },
    ];

    return (
        <>
            {/* Top Header */}
            <header className="top-header">
                <div className="header-search">
                    <Search size={18} className="search-icon" />
                    <input type="text" placeholder="Rechercher..." />
                </div>
                <div className="header-right">
                    <button className="icon-btn">
                        <Bell size={20} />
                        <span className="notification-dot"></span>
                    </button>
                    <div className="user-profile">
                        <div className="avatar">{user?.name ? user.name.charAt(0) : 'A'}</div>
                        <div className="user-info">
                            <span className="user-name">{user?.name || 'Admin'}</span>
                            <span className="user-role">Administrateur</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Sidebar Navigation */}
            <nav className="sidebar">
                <div className="sidebar-logo">
                    <span className="logo-icon">🧾</span>
                    <span className="logo-text">FactuPro</span>
                </div>

                <ul className="nav-menu">
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path ||
                            (link.path !== '/' && location.pathname.startsWith(link.path));

                        return (
                            <li key={link.name} className="nav-item">
                                <Link
                                    to={link.path}
                                    className={`nav-link ${isActive ? 'active' : ''}`}
                                >
                                    {link.icon}
                                    <span>{link.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                <div className="sidebar-footer">
                    {isAdmin && (
                        <Link to="/settings" className="nav-link">
                            <Settings size={20} />
                            <span>Paramètres</span>
                        </Link>
                    )}
                    <button onClick={logout} className="nav-link logout-btn">
                        <LogOut size={20} />
                        <span>Déconnexion</span>
                    </button>
                </div>
            </nav>
        </>
    );
}
