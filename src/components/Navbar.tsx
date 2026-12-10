import React, { useState } from 'react';
import { UtensilsCrossed, Sparkles, Menu as MenuIcon, X, LayoutDashboard, Calendar, ShieldCheck, Phone, ChevronDown } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  user: any;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setCurrentView, onOpenAuth, user, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [featuresDropdown, setFeaturesDropdown] = useState(false);

  const navLinks = [
    { name: 'Home', view: 'home' },
    { name: 'Features', view: 'features' },
    { name: 'Pricing', view: 'pricing' },
    { name: 'About Us', view: 'about' },
    { name: 'Contact', view: 'contact' },
    { name: 'Request Demo', view: 'demo' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => setCurrentView('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl overflow-hidden border border-slate-200 shadow-xs flex items-center justify-center bg-white">
            <img 
              src="/assets/aistudio/file_00000000d04082119d890275e8ba3027_06f1040b.png" 
              alt="ELVORA Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-emerald-400 bg-clip-text text-transparent font-['Playfair_Display',serif]">
                ELVORA
              </span>
              <span className="text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/30">
                SaaS
              </span>
            </div>
            <p className="text-[10px] text-slate-400 tracking-wider uppercase font-medium">
              Restaurant & Café Management
            </p>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.view}
              onClick={() => setCurrentView(link.view)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentView === link.view
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900'
              }`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentView('dashboard')}
                className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-4 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02]"
              >
                <LayoutDashboard className="w-4 h-4" />
                SaaS POS & Dashboard
              </button>
              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <div className="text-right">
                  <p className="text-xs font-bold text-white">{user.name}</p>
                  <p className="text-[10px] text-emerald-400 capitalize">{user.role}</p>
                </div>
                <button
                  onClick={onLogout}
                  className="text-xs text-slate-400 hover:text-rose-400 px-2 py-1 rounded bg-slate-900 border border-slate-800 transition"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <>
              <button
                onClick={() => onOpenAuth('login')}
                className="text-slate-300 hover:text-white px-4 py-2 text-sm font-semibold transition"
              >
                Sign In
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                Get Started Free
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          {user && (
            <button
              onClick={() => setCurrentView('dashboard')}
              className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
            >
              Dashboard
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white bg-slate-900 rounded-lg border border-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.view}
              onClick={() => {
                setCurrentView(link.view);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition ${
                currentView === link.view
                  ? 'bg-emerald-500/10 text-emerald-400 font-bold'
                  : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              {link.name}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
            {user ? (
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center py-2.5 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20 font-semibold text-sm"
              >
                Logout ({user.name})
              </button>
            ) : (
              <>
                <button
                  onClick={() => {
                    onOpenAuth('login');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-2.5 rounded-lg bg-slate-900 text-white border border-slate-800 font-semibold text-sm"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    onOpenAuth('register');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-2.5 rounded-lg bg-emerald-600 text-white font-semibold text-sm shadow-lg shadow-emerald-600/30"
                >
                  Get Started Free
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
