import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, ShieldAlert } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ onNavigate, currentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: '#home' },
    { name: 'About', id: '#about' },
    { name: 'Skills', id: '#skills' },
    { name: 'Projects', id: '#projects' },
    { name: 'Achievements', id: '#achievements' },
    { name: 'Certifications', id: '#certifications' },
    { name: 'Resume', id: '#resume' },
    { name: 'Contact', id: '#contact' },
  ];

  const handleLinkClick = (id) => {
    setIsOpen(false);
    if (currentPage !== 'portfolio') {
      onNavigate('portfolio');
      setTimeout(() => {
        const el = document.querySelector(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const el = document.querySelector(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-3 bg-white/70 dark:bg-darkBg/70 backdrop-blur-md shadow-lg border-b border-slate-200/20 dark:border-slate-800/30' 
        : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Logo */}
          <div 
            onClick={() => handleLinkClick('#home')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="p-2.5 bg-gradient-to-tr from-purple-500 via-indigo-600 to-cyan-500 rounded-xl text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
              <Terminal className="h-5 w-5" />
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-slate-900 to-indigo-950 dark:from-white dark:to-indigo-200 bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
              Gouthami<span className="text-cyan-500 font-medium">.AIML</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.id)}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors duration-300 relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Right Action buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <ThemeToggle />
            <button
              onClick={() => onNavigate(currentPage === 'admin-dashboard' ? 'portfolio' : 'admin-login')}
              className="flex items-center space-x-1.5 px-4.5 py-2.5 text-xs font-semibold rounded-2xl text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:opacity-90 shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ShieldAlert className="h-4 w-4" />
              <span>{currentPage === 'admin-dashboard' ? 'Log Out' : 'Admin Panel'}</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center space-x-3">
            <ThemeToggle />
            <button
              onClick={() => onNavigate(currentPage === 'admin-dashboard' ? 'portfolio' : 'admin-login')}
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 bg-white/90 dark:bg-slate-800 shadow-sm"
              title="Admin Panel"
            >
              <ShieldAlert className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 bg-white/90 dark:bg-slate-800 shadow-sm transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="px-3 pt-2 pb-4 space-y-1 bg-white/95 dark:bg-darkBg/95 backdrop-blur-lg border-b border-slate-200/20 dark:border-slate-800/30">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.id)}
                className="block w-full text-left px-4 py-2.5 rounded-xl text-base font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-cyan-500 dark:hover:text-cyan-400 transition-all"
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
