import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Portfolio from './pages/Portfolio';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import { initializeStorage } from './utils/storage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('portfolio');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Initialize storage seed data on mount
    initializeStorage();

    // Check if session token exists
    const token = localStorage.getItem('adminSessionToken');
    if (token) {
      setIsAdmin(true);
    }

    // Force set initial dark mode class on document element
    const saved = localStorage.getItem('theme');
    const root = window.document.documentElement;
    if (saved === 'light') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsAdmin(true);
    setCurrentPage('admin-dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('adminSessionToken');
    localStorage.removeItem('adminSessionEmail');
    setIsAdmin(false);
    setCurrentPage('portfolio');
  };

  const navigateTo = (page) => {
    if (page === 'admin-login') {
      if (isAdmin) {
        setCurrentPage('admin-dashboard');
      } else {
        setCurrentPage('admin-login');
      }
    } else if (page === 'admin-dashboard') {
      if (isAdmin) {
        setCurrentPage('admin-dashboard');
      } else {
        setCurrentPage('admin-login');
      }
    } else {
      setCurrentPage(page);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-darkBg text-slate-100 transition-colors duration-300 antialiased font-sans">
      {/* Navigation Menu (only displayed on public and login screens) */}
      {currentPage !== 'admin-dashboard' && (
        <Navbar onNavigate={navigateTo} currentPage={currentPage} />
      )}

      {/* Main Routing Body */}
      <main className="flex-grow">
        {currentPage === 'portfolio' && <Portfolio />}
        {currentPage === 'admin-login' && (
          <AdminLogin onLoginSuccess={handleLoginSuccess} onCancel={() => navigateTo('portfolio')} />
        )}
        {currentPage === 'admin-dashboard' && (
          <AdminDashboard onLogout={handleLogout} />
        )}
      </main>

      {/* Footer layout (only displayed on the main portfolio page) */}
      {currentPage === 'portfolio' && <Footer />}
    </div>
  );
}
