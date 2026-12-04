import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Sidebar from './components/sidebar';
import Content from './components/dashboard/content';
import Security from './components/security/security';
import Cabang from './components/cabang/cabang';
import Login from './components/login';
import Archive from './components/archive/Archive';
import Profile from './components/profile/profile';
import KelolaAdmin from './components/admin/kelolaAdmin';

// Komponen layout dashboard dengan sidebar (di luar App agar tidak di-mount ulang tiap render)
const DashboardLayout = ({ children, onLogout }) => (
  <div className="flex h-screen bg-slate-50">
    <Sidebar onLogout={onLogout} />
    <main className="flex-1 overflow-y-auto p-8">{children}</main>
  </div>
);

// Route yang hanya bisa diakses jika login
const ProtectedRoute = ({ element }) => {
  const user = localStorage.getItem('user');
  return user ? element : <Navigate to="/login" />;
};

// Komponen logout yang langsung men-trigger logout
const Logout = ({ onLogout }) => {
  const navigate = useNavigate();

  useEffect(() => {
    onLogout();
    navigate('/login');
  }, []);

  return null;
};

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('user');
  });

  // Cek apakah user sudah login saat pertama kali render
  useEffect(() => {
    // Tidak perlu clear localStorage di sini!
    setIsAuthenticated(!!localStorage.getItem('user'));
  }, []);

  // Simpan data user ke localStorage saat login
  const handleLogin = (user) => {
    localStorage.setItem('user', JSON.stringify(user));
    setIsAuthenticated(true);
  };

  // Hapus data user saat logout
  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <Routes>
        {/* Default route akan redirect ke /login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Login route */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />

        {/* Dashboard (Home) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute element={<DashboardLayout onLogout={handleLogout}><Content /></DashboardLayout>} />
          }
        />

        {/* Security Management */}
        <Route
          path="/security"
          element={
            <ProtectedRoute element={<DashboardLayout onLogout={handleLogout}><Security /></DashboardLayout>} />
          }
        />

        {/* Cabang Management */}
        <Route
          path="/cabang"
          element={
            <ProtectedRoute element={<DashboardLayout onLogout={handleLogout}><Cabang /></DashboardLayout>} />
          }
        />

        {/* Arsip Laporan */}
        <Route
          path="/archive"
          element={
            <ProtectedRoute element={<DashboardLayout onLogout={handleLogout}><Archive /></DashboardLayout>} />
          }
        />

        {/* Kelola Admin */}
        <Route
          path="/kelola-admin"
          element={
            <ProtectedRoute element={<DashboardLayout onLogout={handleLogout}><KelolaAdmin /></DashboardLayout>} />
          }
        />

        {/* Profile Admin */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute element={<DashboardLayout onLogout={handleLogout}><Profile /></DashboardLayout>} />
          }
        />

        {/* Logout */}
        <Route path="/logout" element={<Logout onLogout={handleLogout} />} />
          
        {/* Catch all route → redirect ke login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default App;
