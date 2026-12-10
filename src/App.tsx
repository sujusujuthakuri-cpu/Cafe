import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { FeaturesView } from './components/FeaturesView';
import { PricingView } from './components/PricingView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { DemoView } from './components/DemoView';
import { LegalView } from './components/LegalView';
import { DashboardView } from './components/DashboardView';
import { AuthModal } from './components/AuthModal';
import { QrMenuView } from './components/QrMenuView';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);
  const [qrContext, setQrContext] = useState<{
    tableId?: string | null;
    tableName?: string | null;
    fromDashboard?: boolean;
  }>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('qr') === 'menu') {
      setQrContext({
        tableId: params.get('tableId'),
        tableName: params.get('tableName'),
        fromDashboard: false,
      });
      setCurrentView('qr-menu');
    }

    const savedUser = localStorage.getItem('elvora_user');
    const savedToken = localStorage.getItem('elvora_token');
    if (savedUser && savedToken) {
      try {
        setUser(JSON.parse(savedUser));
        setToken(savedToken);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleLoginSuccess = (userData: any, userToken: string) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem('elvora_user', JSON.stringify(userData));
    localStorage.setItem('elvora_token', userToken);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('elvora_user');
    localStorage.removeItem('elvora_token');
    setCurrentView('home');
  };

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleUpdateUser = (updatedUser: any) => {
    setUser(updatedUser);
    localStorage.setItem('elvora_user', JSON.stringify(updatedUser));
  };

  const handlePreviewQrMenu = (tableId?: string | null, tableName?: string | null) => {
    setQrContext({ tableId: tableId || null, tableName: tableName || null, fromDashboard: true });
    setCurrentView('qr-menu');
  };

  const isStandaloneView = currentView === 'dashboard' || currentView === 'qr-menu';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {!isStandaloneView && (
        <Navbar
          currentView={currentView}
          setCurrentView={setCurrentView}
          onOpenAuth={handleOpenAuth}
          user={user}
          onLogout={handleLogout}
        />
      )}

      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView setCurrentView={setCurrentView} onOpenAuth={handleOpenAuth} />
        )}
        {currentView === 'features' && (
          <FeaturesView onOpenAuth={handleOpenAuth} setCurrentView={setCurrentView} />
        )}
        {currentView === 'pricing' && (
          <PricingView onOpenAuth={handleOpenAuth} setCurrentView={setCurrentView} />
        )}
        {currentView === 'about' && (
          <AboutView setCurrentView={setCurrentView} />
        )}
        {currentView === 'contact' && (
          <ContactView setCurrentView={setCurrentView} />
        )}
        {currentView === 'demo' && (
          <DemoView setCurrentView={setCurrentView} />
        )}
        {currentView === 'legal' && (
          <LegalView setCurrentView={setCurrentView} />
        )}
        {currentView === 'dashboard' && (
          <DashboardView
            user={user}
            onUpdateUser={handleUpdateUser}
            onLogout={handleLogout}
            setCurrentView={setCurrentView}
            onPreviewQrMenu={handlePreviewQrMenu}
          />
        )}
        {currentView === 'qr-menu' && (
          <QrMenuView
            initialTableId={qrContext.tableId}
            initialTableName={qrContext.tableName}
            onBackToDashboard={qrContext.fromDashboard ? () => setCurrentView('dashboard') : undefined}
            onBackToHome={!qrContext.fromDashboard ? () => {
              window.history.replaceState({}, '', window.location.pathname);
              setCurrentView('home');
            } : undefined}
          />
        )}
      </main>

      {!isStandaloneView && (
        <Footer setCurrentView={setCurrentView} />
      )}

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}
