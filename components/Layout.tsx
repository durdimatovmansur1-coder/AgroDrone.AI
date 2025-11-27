import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Sprout, Menu, X, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;
  
  const navLinks = [
    { path: '/', label: 'Loyiha' },
    { path: '/system', label: 'Tizim' },
    { path: '/parts', label: 'Qismlar' },
    { path: '/efficiency', label: 'Samaradorlik' },
    { path: '/team', label: 'Jamoa' },
  ];

  return (
    <div className="min-h-screen font-sans text-gray-100 bg-agro-dark selection:bg-agro-green selection:text-black flex flex-col relative overflow-x-hidden">
       {/* Ambient Background Glow */}
       <div className="fixed top-0 left-0 w-full h-[500px] bg-agro-green/5 blur-[120px] rounded-full pointer-events-none -z-10 translate-y-[-50%]" />
       
       {/* Navigation */}
       <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-agro-dark/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group" onClick={() => setIsMobileMenuOpen(false)}>
             <div className="relative">
                <div className="absolute inset-0 bg-agro-green blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
                <Sprout className="text-agro-green w-8 h-8 relative z-10" />
             </div>
             <span className="text-2xl font-extrabold tracking-tight">Agro<span className="text-agro-green">Drone</span>.AI</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive(link.path) ? 'text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute inset-0 bg-white/10 rounded-lg border border-white/5"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Link to="/consultant" className="flex items-center gap-2 bg-agro-green text-agro-dark px-5 py-2.5 rounded-full font-bold hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all transform hover:-translate-y-0.5">
              <Cpu size={18} />
              <span>AI Maslahat</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-20 left-0 w-full bg-agro-dark/95 backdrop-blur-xl border-b border-white/10 z-40 overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-lg font-medium p-3 rounded-xl border ${
                    isActive(link.path) 
                      ? 'bg-agro-green/10 border-agro-green/30 text-agro-green' 
                      : 'border-transparent text-gray-400 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link 
                to="/consultant" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-agro-green text-agro-dark p-3 rounded-xl font-bold text-center mt-2 flex items-center justify-center gap-2"
              >
                <Cpu size={20} />
                AI Maslahat
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow pt-20 relative z-10">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 bg-black/40 mt-auto relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500 text-sm">
          <div className="flex justify-center items-center gap-2 mb-4 opacity-50 hover:opacity-100 transition-opacity">
             <Sprout className="text-agro-green w-5 h-5" />
             <span className="font-bold text-gray-300">AgroDrone AI</span>
          </div>
          <p className="max-w-md mx-auto">
            O'zbekiston qishloq xo'jaligini raqamlashtirish va sun'iy intellekt orqali hosildorlikni oshirish loyihasi.
          </p>
          <div className="mt-6 text-xs text-gray-600">
            © 2024 Innovatsion Rivojlanish.
          </div>
        </div>
      </footer>
    </div>
  );
};