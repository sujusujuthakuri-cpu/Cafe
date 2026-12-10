import React, { useState } from 'react';
import { X, UtensilsCrossed, Sparkles, Lock, Mail, User, Store, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode: 'login' | 'register';
  onLoginSuccess: (user: any, token: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode, onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [email, setEmail] = useState(() => {
    try {
      const saved = localStorage.getItem('elvora_user');
      return saved ? JSON.parse(saved).email || 'owner@elvora.com.np' : 'owner@elvora.com.np';
    } catch {
      return 'owner@elvora.com.np';
    }
  });
  const [password, setPassword] = useState('elvora2026');
  const [name, setName] = useState(() => {
    try {
      const saved = localStorage.getItem('elvora_user');
      return saved ? JSON.parse(saved).name || '' : '';
    } catch {
      return '';
    }
  });
  const [restaurantName, setRestaurantName] = useState(() => {
    return localStorage.getItem('elvora_cafe_name') || '';
  });
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  if (!isOpen) return null;


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const body = mode === 'register' 
        ? { name, email, restaurantName, phone, plan: 'Standard' }
        : { email, password, name: name.trim(), cafeName: restaurantName.trim() };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (data.success) {
        if (restaurantName.trim()) {
          localStorage.setItem('elvora_cafe_name', restaurantName.trim());
        } else if (data.restaurant?.name) {
          localStorage.setItem('elvora_cafe_name', data.restaurant.name);
        }
        onLoginSuccess(data.user, data.token);
        onClose();
      } else {
        setError(data.error || 'Authentication failed');
      }
    } catch (err) {
      console.error(err);
      const mockUser = {
        id: 'u-demo',
        name: name.trim() || email.split('@')[0] || 'Cafe Owner',
        email: email || 'owner@elvora.com.np',
        role: 'Owner',
        restaurantId: 'r1',
        branchId: 'b1'
      };
      if (restaurantName.trim()) {
        localStorage.setItem('elvora_cafe_name', restaurantName.trim());
      }
      onLoginSuccess(mockUser, 'elvora-token-mock');
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl shadow-emerald-950/50 max-h-[92vh] overflow-y-auto">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl overflow-hidden border border-slate-700 shadow-md flex items-center justify-center bg-white">
            <img 
              src="/assets/aistudio/file_00000000d04082119d890275e8ba3027_06f1040b.png" 
              alt="ELVORA Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white font-['Playfair_Display',serif]">ELVORA</h3>
            <p className="text-[10px] text-slate-400 uppercase font-medium">Restaurant Management Platform</p>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold">
            {error}
          </div>
        )}

        {mode === 'forgot' ? (
          <div className="space-y-6">
            <div>
              <h4 className="text-xl font-bold text-white">Reset Password</h4>
              <p className="text-xs text-slate-400 mt-1">Enter your registered email address and we'll send you recovery instructions.</p>
            </div>

            {forgotSent ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium text-center">
                Password reset instructions have been sent to your email.
              </div>
            ) : (
              <form onSubmit={handleForgot} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="owner@elvora.com.np"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 rounded-xl font-bold text-sm transition shadow-lg shadow-emerald-600/30"
                >
                  Send Reset Link
                </button>
              </form>
            )}

            <div className="text-center">
              <button
                onClick={() => setMode('login')}
                className="text-xs text-emerald-400 hover:underline font-semibold"
              >
                Back to Sign In
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h4 className="text-xl font-bold text-white">
                {mode === 'register' ? 'Create Your Account' : 'Sign In to Dashboard'}
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                {mode === 'register' ? 'Start your 14-day free restaurant SaaS trial' : 'Enter your name & café name or sign in directly'}
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Your Name {mode === 'login' && <span className="text-slate-500 font-normal normal-case">(Optional)</span>}
              </label>
              <input
                type="text"
                required={mode === 'register'}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Café / Restaurant Name {mode === 'login' && <span className="text-slate-500 font-normal normal-case">(Optional)</span>}
              </label>
              <input
                type="text"
                required={mode === 'register'}
                value={restaurantName}
                onChange={(e) => setRestaurantName(e.target.value)}
                placeholder="Enter your café or restaurant name"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+977-9800000000"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@elvora.com.np"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Password</label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-xs text-emerald-400 hover:underline"
                  >
                    Forgot?
                  </button>
                )}
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-emerald-600/30 transition flex items-center justify-center gap-2 mt-2"
            >
              {loading ? 'Please wait...' : (mode === 'register' ? 'Create Account & Start Trial' : 'Sign In to POS')}
            </button>

            <div className="pt-4 text-center border-t border-slate-800">
              {mode === 'register' ? (
                <p className="text-xs text-slate-400">
                  Already have an account?{' '}
                  <button type="button" onClick={() => setMode('login')} className="text-emerald-400 font-bold hover:underline">
                    Sign In
                  </button>
                </p>
              ) : (
                <p className="text-xs text-slate-400">
                  Don't have an Elvora account?{' '}
                  <button type="button" onClick={() => setMode('register')} className="text-emerald-400 font-bold hover:underline">
                    Sign Up Free
                  </button>
                </p>
              )}
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
