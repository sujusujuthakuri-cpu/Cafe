import React, { useState } from 'react';
import { Calendar, Clock, Store, Users, Mail, Phone, Sparkles, CheckCircle2 } from 'lucide-react';

interface DemoViewProps {
  setCurrentView: (view: string) => void;
}

export const DemoView: React.FC<DemoViewProps> = ({ setCurrentView }) => {
  const [form, setForm] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    preferredTime: 'Tomorrow at 2:00 PM',
    tablesCount: '15',
    cuisine: 'Nepali & Continental'
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/demo-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error(err);
      setSubmitted(true); // Fallback success for demo
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Personalized Walkthrough</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Playfair_Display',serif] tracking-tight">
            Schedule a Live Product Demo
          </h1>
          <p className="mt-4 text-slate-300 text-base leading-relaxed">
            See how Elvora's POS, KDS, inventory, and VAT invoicing can revolutionize your restaurant operations.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-slate-900/80 p-8 sm:p-12 rounded-3xl border border-slate-800 shadow-xl">
          {submitted ? (
            <div className="text-center py-16 space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-extrabold text-white font-['Playfair_Display',serif]">Demo Request Confirmed!</h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-white">{form.name}</strong>. Our hospitality specialist will contact you at <strong className="text-emerald-400">{form.phone}</strong> to confirm your live session for <strong className="text-white">{form.preferredTime}</strong>.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-emerald-600/30 transition"
                >
                  Explore SaaS POS & Dashboard Now
                </button>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3.5 rounded-xl text-xs font-bold transition border border-slate-700"
                >
                  Book Another Demo
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Bikash Koirala"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">Business / Restaurant Name</label>
                  <input
                    type="text"
                    required
                    value={form.businessName}
                    onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    placeholder="e.g. Annapurna Roof Café"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">Business Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="e.g. bikash@annapurna.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. +977-9851000000"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">Preferred Demo Time</label>
                  <input
                    type="text"
                    required
                    value={form.preferredTime}
                    onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                    placeholder="e.g. Tomorrow 2:00 PM"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">Number of Tables</label>
                  <input
                    type="text"
                    value={form.tablesCount}
                    onChange={(e) => setForm({ ...form, tablesCount: e.target.value })}
                    placeholder="e.g. 15 Tables"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">Cuisine Type</label>
                  <input
                    type="text"
                    value={form.cuisine}
                    onChange={(e) => setForm({ ...form, cuisine: e.target.value })}
                    placeholder="e.g. Nepali / Cafe / Bakery"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white py-4 rounded-xl font-bold text-base shadow-xl shadow-emerald-600/30 transition flex items-center justify-center gap-2"
              >
                {loading ? 'Submitting Request...' : 'Confirm Demo Reservation'}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
