import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import AdminLayout from './components/AdminLayout';
import ClientLayout from './components/ClientLayout';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import GoogleCallback from './pages/GoogleCallback';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminFactures from './pages/admin/Factures';
import AdminClients from './pages/admin/Clients';
import AdminProduits from './pages/admin/Produits';
import AdminDevis from './pages/admin/Devis';
import AdminFactureDetail from './pages/admin/FactureDetail';
import NouvelleFacture from './pages/admin/NouvelleFacture';
import NouvelleDevis from './pages/admin/NouvelleDevis';
import AdminSettings from './pages/admin/Settings';

// Client Pages
import ClientFactures from './pages/client/MesFactures';
import ClientFactureDetail from './pages/client/FactureDetail';
import ClientProfile from './pages/client/MonProfil';
import NouvelleFactureClient from './pages/client/NouvelleFactureClient';

export default function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/auth/google/callback" element={<GoogleCallback />} />

          {/* Admin Portal */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="factures" element={<AdminFactures />} />
            <Route path="factures/:id" element={<AdminFactureDetail />} />
            <Route path="factures/nouvelle" element={<NouvelleFacture />} />
            <Route path="clients" element={<AdminClients />} />
            <Route path="produits" element={<AdminProduits />} />
            <Route path="devis" element={<AdminDevis />} />
            <Route path="devis/nouveau" element={<NouvelleDevis />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* Client Portal */}
          <Route path="/client" element={
            <ProtectedRoute allowedRoles={['client']}>
              <ClientLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/client/mes-factures" replace />} />
            <Route path="mes-factures" element={<ClientFactures />} />
            <Route path="mes-factures/nouvelle" element={<NouvelleFactureClient />} />
            <Route path="mes-factures/:id" element={<ClientFactureDetail />} />
            <Route path="mon-profil" element={<ClientProfile />} />
          </Route>

          {/* Default Route */}
          <Route path="/" element={<Home />} />
          <Route path="*" element={<div className="p-10 text-center">Page non trouvée</div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
