import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function GoogleCallback() {
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    const { googleLogin } = useAuth();

    useEffect(() => {
        const fetchGoogleUser = async () => {
            try {
                // Forward the query constraints to the backend API
                const searchParams = location.search;
                if (!searchParams) {
                    throw new Error("Aucun paramètre de retour de Google");
                }

                const response = await api.get(`/auth/google/callback${searchParams}`);

                if (response.data && response.data.token && response.data.user) {
                    googleLogin(response.data.token, response.data.user);
                    toast.success('Connexion Google réussie');

                    if (response.data.user.role === 'admin') {
                        navigate('/admin/dashboard', { replace: true });
                    } else {
                        navigate('/client/mes-factures', { replace: true });
                    }
                }
            } catch (error) {
                console.error('Erreur callback google:', error);
                toast.error('Échec de la connexion avec Google.');
                navigate('/login', { replace: true });
            } finally {
                setLoading(false);
            }
        };

        fetchGoogleUser();
    }, [location.search, navigate, googleLogin]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="flex flex-col items-center">
                    <div className="loader border-t-indigo-600 w-12 h-12 mb-4"></div>
                    <p className="text-slate-500 font-medium">Connexion en cours...</p>
                </div>
            </div>
        );
    }

    return null;
}
