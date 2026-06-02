import React, { useState } from 'react';
import { ShieldAlert, Key, Mail, ArrowLeft, AlertTriangle } from 'lucide-react';

export default function AdminLogin({ onLoginSuccess, onCancel }) {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please provide both email and password.');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate server latency for premium feel
    setTimeout(() => {
      if (formData.email === 'admin@gouthami.com' && formData.password === 'admingouthami') {
        localStorage.setItem('adminSessionToken', 'mock-jwt-token-sih-2025');
        localStorage.setItem('adminSessionEmail', formData.email);
        onLoginSuccess();
      } else {
        setError('Invalid email or secret credentials.');
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-16 px-4 bg-gradient-mesh relative">
      
      {/* Back button */}
      <button
        onClick={onCancel}
        className="absolute top-24 left-4 sm:left-8 flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-purple-500 transition-colors bg-white dark:bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-200/50 dark:border-slate-700/40 shadow-sm cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Portfolio</span>
      </button>

      {/* Card wrapper */}
      <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl bg-white dark:bg-darkCard border border-slate-200/50 dark:border-slate-800/30 shadow-xl relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none"></div>

        {/* Header */}
        <div className="text-center mb-8 relative z-10">
          <div className="inline-flex p-3.5 bg-purple-600/10 text-purple-600 dark:text-purple-400 rounded-2xl mb-4 border border-purple-500/15 animate-pulse-slow">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            Administrator Gateway
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            Secure login to manage projects, certificates, achievements, and messages database.
          </p>
        </div>

        {/* Error panel */}
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-200/25 flex items-start space-x-2.5 text-xs animate-in fade-in slide-in-from-top-1">
            <AlertTriangle className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 focus:bg-white dark:bg-slate-900/60 dark:focus:bg-slate-900 border border-slate-200/50 dark:border-slate-800/30 focus:border-cyan-500 dark:focus:border-cyan-400 outline-none text-sm text-slate-800 dark:text-slate-100 transition-all duration-200"
                placeholder="admin@gouthami.com"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label htmlFor="password" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              Secret Password
            </label>
            <div className="relative">
              <Key className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 focus:bg-white dark:bg-slate-900/60 dark:focus:bg-slate-900 border border-slate-200/50 dark:border-slate-800/30 focus:border-cyan-500 dark:focus:border-cyan-400 outline-none text-sm text-slate-800 dark:text-slate-100 transition-all duration-200"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 flex items-center justify-center space-x-2 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:opacity-95 disabled:bg-slate-400 text-white font-bold shadow-lg hover:scale-[1.02] active:scale-95 cursor-pointer disabled:cursor-not-allowed transition-all duration-300"
          >
            <span>{loading ? 'Authenticating Gateway...' : 'Unlock Admin Dashboard'}</span>
          </button>
        </form>

      </div>
    </div>
  );
}
