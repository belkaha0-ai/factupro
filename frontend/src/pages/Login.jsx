import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, ArrowRight, Package } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Bienvenue, ${user.name} !`);

      if (user.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate('/client/mes-factures', { replace: true });
      }
    } catch (err) {
      toast.error('Identifiants incorrects ou erreur de connexion.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 font-sans p-6 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/30 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-200/30 blur-[120px] rounded-full" />

      <div className="w-full max-w-[440px] relative z-10 animate-fade-in">
        <div className="bg-white/70 backdrop-blur-2xl rounded-[40px] p-12 shadow-2xl shadow-indigo-200/20 border border-white">
          <div className="flex flex-col items-center mb-12">
            <div className="w-16 h-16 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-3xl flex items-center justify-center shadow-xl shadow-indigo-500/20 mb-6 group-hover:scale-110 transition-transform duration-500">
              <Package className="text-white" size={32} />
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Factu<span className="text-indigo-600">Pro</span></h1>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em]">Pilotage de votre activité</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email professionnel</label>
              <div className="relative group focus-within:ring-2 focus-within:ring-indigo-100 rounded-2xl transition-all">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 bg-slate-100/50 border-none rounded-2xl focus:bg-white transition-all outline-none font-bold text-sm"
                  placeholder="nom@entreprise.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mot de passe</label>
              <div className="relative group focus-within:ring-2 focus-within:ring-indigo-100 rounded-2xl transition-all">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 bg-slate-100/50 border-none rounded-2xl focus:bg-white transition-all outline-none font-bold text-sm"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-900/20 hover:bg-indigo-500 active:scale-[0.98] transition-all flex items-center justify-center group"
            >
              {loading ? (
                <div className="loader mr-2 border-t-white"></div>
              ) : (
                <>
                  Se connecter
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 flex flex-col space-y-4">
            <div className="relative flex items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink-0 mx-4 text-slate-400 text-xs font-medium uppercase tracking-widest">Ou continuer avec</span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            <button
              onClick={async () => {
                try {
                  const { default: api } = await import('../services/api');
                  const res = await api.get('/auth/google/redirect');
                  window.location.href = res.data.url;
                } catch (e) {
                  toast.error('Erreur de redirection Google');
                }
              }}
              className="w-full py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold text-sm shadow-sm hover:bg-slate-50 hover:shadow-md active:scale-[0.98] transition-all flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
          </div>

          <div className="mt-8 text-center pt-8 border-t border-slate-100">
            <p className="text-slate-400 text-sm font-medium">
              Nouveau sur FactuPro ?{' '}
              <button
                onClick={() => navigate('/register')}
                className="text-indigo-600 font-black hover:text-indigo-500 transition-colors"
              >
                Créer un compte
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
