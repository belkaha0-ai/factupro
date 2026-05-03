import { Link } from 'react-router-dom';
import { ArrowRight, Receipt, Users, BarChart3, ShieldCheck, Zap } from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-slate-50 selection:bg-indigo-100 selection:text-indigo-900">
            {/* Minimalist Navigation */}
            <nav className="glass-header w-full">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center shadow-indigo-glow">
                                <Receipt className="w-6 h-6 text-white" />
                            </div>
                            <span className="font-display font-bold text-2xl text-slate-800 tracking-tight">
                                Factu<span className="text-indigo-600">Pro</span>
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link
                                to="/login"
                                className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                            >
                                Connexion
                            </Link>
                            <Link
                                to="/register"
                                className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/20 transition-all active:scale-95"
                            >
                                S'inscrire
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative overflow-hidden">
                {/* Background Details */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
                    <div className="absolute top-40 right-1/4 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32">
                    <div className="text-center max-w-3xl mx-auto animate-slide-up">
                        <h1 className="text-5xl md:text-6xl font-display font-bold text-slate-900 leading-tight mb-8">
                            Gérez vos factures avec <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-primary-500">
                                élégance et simplicité
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
                            FactuPro est la solution premium pour les indépendants et les PME.
                            Créez des devis, suivez vos factures et gérez vos clients sur une interface moderne.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                to="/register"
                                className="w-full sm:w-auto px-8 py-4 text-base font-medium text-white bg-indigo-600 rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 hover:shadow-xl hover:shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 group"
                            >
                                Commencer gratuitement
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                to="/login"
                                className="w-full sm:w-auto px-8 py-4 text-base font-medium text-slate-700 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 hover:shadow-md transition-all flex items-center justify-center"
                            >
                                Accéder à mon espace
                            </Link>
                        </div>

                        {/* Social Proof */}
                        <div className="mt-16 pt-10 border-t border-slate-200/60 max-w-xl mx-auto">
                            <p className="text-sm text-slate-500 font-medium mb-6 uppercase tracking-wider">
                                Fonctionnalités de confiance
                            </p>
                            <div className="flex justify-center gap-8 text-slate-400">
                                <div className="flex flex-col items-center gap-2">
                                    <ShieldCheck className="w-8 h-8 opacity-75" />
                                    <span className="text-xs font-medium">Sécurisé</span>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                    <Zap className="w-8 h-8 opacity-75" />
                                    <span className="text-xs font-medium">Rapide</span>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                    <Users className="w-8 h-8 opacity-75" />
                                    <span className="text-xs font-medium">Collaboratif</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Features Section */}
            <section className="bg-white py-24 border-t border-slate-100 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">
                            Tout ce dont vous avez besoin
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Des outils performants conçus pour vous faire gagner du temps et vous concentrer sur l'essentiel : votre métier.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="premium-card p-8 group">
                            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                                <Receipt className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Facturation Intuitive</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Créez et envoyez des factures professionnelles en quelques clics. Suivez les paiements en temps réel.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="premium-card p-8 group">
                            <div className="w-14 h-14 bg-sky-50 text-sky-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-sky-600 group-hover:text-white transition-colors duration-300">
                                <Users className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Gestion Clients</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Centralisez les informations de vos clients. Historique complet des devis et factures par client.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="premium-card p-8 group">
                            <div className="w-14 h-14 bg-violet-50 text-violet-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-violet-600 group-hover:text-white transition-colors duration-300">
                                <BarChart3 className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Tableau de Bord</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Visualisez votre chiffre d'affaires, analysez vos performances et anticipez votre trésorerie.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                            <Receipt className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-display font-bold text-xl text-white tracking-tight">
                            Factu<span className="text-indigo-400">Pro</span>
                        </span>
                    </div>
                    <p className="text-sm">
                        © {new Date().getFullYear()} FactuPro. Tous droits réservés.
                    </p>
                </div>
            </footer>
        </div>
    );
}
