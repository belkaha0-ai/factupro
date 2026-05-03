import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles = [] }) {
    const { isAuthenticated, user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="app-loading">
                <div className="loader"></div>
                <p>Vérification des droits d'accès...</p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // If specific roles are required and the user's role isn't included
    if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
        const target = user?.role === 'admin' ? '/admin/dashboard' : '/client/mes-factures';
        return <Navigate to={target} replace />;
    }

    return children;
}
