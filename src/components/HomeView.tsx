import React, { useState } from 'react';
import { 
  UtensilsCrossed, Sparkles, ArrowRight, CheckCircle2, ShieldCheck, 
  Zap, QrCode, Smartphone, BarChart3, Users, Layers, Star, Play, 
  ChevronDown, ChevronUp, DollarSign, Store, Clock, Award 
} from 'lucide-react';

interface HomeViewProps {
  setCurrentView: (view: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setCurrentView, onOpenAuth }) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does Elvora simplify restaurant and café management?',
      a: 'Elvora unifies your front-of-house POS, kitchen display system (KDS), table management, QR digital ordering, inventory tracking, and 13% VAT billing into one lightning-fast cloud SaaS platform.'
    },
    {
      q: 'Is Elvora compliant with Nepal tax regulations (IRD VAT)?',
      a: 'Yes! Elvora is fully equipped with automatic 13% VAT calculation, service charge management, and detailed sales reporting tailored for Nepalese hospitality businesses.'
    },
    {
      q: 'Can I manage multiple restaurant branches from a single account?',
      a: 'Absolutely. Elvora Premium supports multi-branch management, allowing you to monitor sales, inventory transfers, and employee performance across all outlets in real time.'
    },
    {
      q: 'What kind of hardware do I need to run Elvora?',
      a: 'Elvora is a cloud-native web platform. It runs smoothly on any iPad, Android tablet, POS terminal, laptop, or smartphone with modern web browsers and thermal receipt printers.'
    },
    {
      q: 'How does the free trial work?',
      a: 'You can start your 14-day free trial instantly without a credit card. Experience full access to POS, inventory, and analytics right away.'
    }
  ];

  return (
    <div className="bg-slate-950 text-slate-100 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-28 overflow-hidden">
        {/* Background gradient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-emerald-600/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-8 animate-pulse">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>The #1 Restaurant & Café SaaS Platform in Nepal</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-5xl mx-auto leading-[1.1] font-['Playfair_Display',serif]">
            Run Your Restaurant Smarter with <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-400 bg-clip-text text-transparent">Elvora</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Elevate guest experiences and streamline operations with our lightning-fast POS, Kitchen Display System (KDS), QR digital menu, inventory control, and 13% VAT billing.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenAuth('register')}
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-emerald-600/30 transition-all hover:scale-105"
            >
              <Sparkles className="w-5 h-5 text-amber-300" />
              Start Free Trial (No Card Required)
            </button>
            <button
              onClick={() => setCurrentView('demo')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-2xl font-bold text-base border border-slate-800 shadow-lg transition-all hover:border-emerald-500/50"
            >
              <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
              Book Live Product Demo
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 14-Day Free Trial</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Setup in 10 Minutes</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> IRD Nepal VAT Ready (13%)</span>
          </div>

          {/* SaaS Dashboard Preview Mockup */}
          <div className="mt-16 relative max-w-6xl mx-auto rounded-3xl p-3 bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700/80 shadow-2xl shadow-emerald-950/50">
            <div className="absolute -top-3 left-8 flex items-center gap-2 bg-slate-900 px-4 py-1 rounded-full border border-slate-700 text-xs text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              Live Elvora SaaS Dashboard Preview
            </div>
            
            <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 p-6 text-left">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-900">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Store className="w-5 h-5 text-emerald-400" />
                    Himalayan Bites & Café (Durbar Marg Flagship)
                  </h3>
                  <p className="text-xs text-slate-400">Real-time multi-branch operations & daily revenue tracking</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-lg text-xs font-semibold">
                    Branch: Open
                  </span>
                  <button 
                    onClick={() => setCurrentView('dashboard')}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-lg shadow-emerald-600/30"
                  >
                    Launch Full POS <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                  <p className="text-xs text-slate-400">Today's Total Sales</p>
                  <p className="text-2xl font-extrabold text-white mt-1">NPR 48,250</p>
                  <span className="text-[10px] text-emerald-400 font-medium bg-emerald-500/10 px-1.5 py-0.5 rounded">↑ 18% vs yesterday</span>
                </div>
                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                  <p className="text-xs text-slate-400">Active Orders (KDS)</p>
                  <p className="text-2xl font-extrabold text-amber-400 mt-1">6 Active</p>
                  <span className="text-[10px] text-slate-400">Avg prep time: 14m</span>
                </div>
                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                  <p className="text-xs text-slate-400">Active Tables</p>
                  <p className="text-2xl font-extrabold text-blue-400 mt-1">12 / 18</p>
                  <span className="text-[10px] text-blue-400 font-medium">66% Occupancy</span>
                </div>
                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                  <p className="text-xs text-slate-400">VAT Collected (13%)</p>
                  <p className="text-2xl font-extrabold text-purple-400 mt-1">NPR 6,272</p>
                  <span className="text-[10px] text-purple-400 font-medium">IRD Compliant</span>
                </div>
              </div>

              {/* Active Orders Table Preview */}
              <div className="space-y-3">
                <div className="text-sm font-bold text-white flex items-center justify-between">
                  <span>Recent Kitchen Orders (KDS Feed)</span>
                  <span className="text-xs text-emerald-400 font-normal">Auto-syncing in real-time</span>
                </div>
                <div className="space-y-2">
                  <div className="bg-slate-900 p-3 rounded-xl flex items-center justify-between border border-slate-800/80 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
                      <div>
                        <p className="font-semibold text-white">Table 1 (Indoor VIP) — Dine-In</p>
                        <p className="text-xs text-slate-400">2x Signature Buff Jhol Momo, 2x Masala Chiya</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-lg text-xs font-bold">
                        Preparing
                      </span>
                      <span className="text-xs text-slate-400 font-mono">14m ago</span>
                    </div>
                  </div>

                  <div className="bg-slate-900 p-3 rounded-xl flex items-center justify-between border border-slate-800/80 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                      <div>
                        <p className="font-semibold text-white">Table 3 (Rooftop) — Dine-In</p>
                        <p className="text-xs text-slate-400">1x Thakali Khaja Set (Non-Veg), 1x Everest Cold Brew</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-lg text-xs font-bold">
                        Ready to Serve
                      </span>
                      <span className="text-xs text-slate-400 font-mono">5m ago</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-16 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-8">
            Trusted by Nepal's Finest Restaurants, Cafés & Hotels
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-center opacity-85">
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-center gap-2">
              <UtensilsCrossed className="w-5 h-5 text-emerald-400" />
              <span className="font-bold text-white text-sm">Himalayan Bites</span>
            </div>
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="font-bold text-white text-sm">Everest Peak Lounge</span>
            </div>
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-center gap-2">
              <Store className="w-5 h-5 text-blue-400" />
              <span className="font-bold text-white text-sm">Annapurna Roof Café</span>
            </div>
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-center gap-2">
              <Award className="w-5 h-5 text-purple-400" />
              <span className="font-bold text-white text-sm">Thakali Kitchen KTM</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Overview */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">All-In-One SaaS Suite</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-['Playfair_Display',serif]">
            Everything You Need to Run a Profitable Restaurant
          </h3>
          <p className="mt-4 text-slate-400 text-base">
            Replace clunky traditional software with Elvora's blazing fast, secure, cloud-native hospitality platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 hover:border-emerald-500/50 transition group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition">
              <Zap className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">Lightning-Fast Smart POS</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Process dine-in, takeaway, and delivery orders instantly. Supports split bills, custom discounts, and IRD Nepal 13% VAT calculation.
            </p>
          </div>

          <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 hover:border-emerald-500/50 transition group">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition">
              <QrCode className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">QR Digital Menu & Ordering</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Let guests scan table QR codes to browse gorgeous digital menus, place orders directly to the kitchen, and pay securely.
            </p>
          </div>

          <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 hover:border-emerald-500/50 transition group">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition">
              <Layers className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">Kitchen Display System (KDS)</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Eliminate paper tickets. Send orders instantly to kitchen screens with audio alerts, preparation timers, and status tracking.
            </p>
          </div>

          <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 hover:border-emerald-500/50 transition group">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">Inventory & Stock Tracking</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Monitor ingredient levels in real time. Get low stock alerts, recipe costing, and automated purchase orders from verified suppliers.
            </p>
          </div>

          <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 hover:border-emerald-500/50 transition group">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/10 flex items-center justify-center text-teal-400 mb-6 group-hover:scale-110 transition">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">Staff & Multi-Branch Control</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Manage roles, permissions, and attendance for cashiers, waiters, and chefs. Oversee all your restaurant branches from one master dashboard.
            </p>
          </div>

          <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 hover:border-emerald-500/50 transition group">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-400 mb-6 group-hover:scale-110 transition">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">Secure Cloud & Offline Mode</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Bank-grade data encryption, automated backups, and resilient offline continuity so your restaurant never skips a beat during internet outages.
            </p>
          </div>

        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => setCurrentView('features')}
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-bold text-base transition"
          >
            Explore all 14 Elvora features in detail <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Customer Testimonial Section */}
      <section className="py-20 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center gap-1 text-amber-400 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-amber-400" />
            ))}
          </div>
          <blockquote className="text-2xl sm:text-3xl font-medium text-white italic font-['Playfair_Display',serif] leading-relaxed">
            "Elvora completely transformed how we manage our Durbar Marg and Thamel outlets. Order turnaround times dropped by 40%, and VAT reporting is now 100% effortless."
          </blockquote>
          <div className="mt-8">
            <p className="font-bold text-white text-base">Suman Adhikari</p>
            <p className="text-xs text-slate-400">Managing Director, Himalayan Bites & Café Group</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">Got Questions?</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-['Playfair_Display',serif]">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden transition"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full px-6 py-5 text-left flex items-center justify-between font-bold text-white text-base focus:outline-none"
              >
                <span>{faq.q}</span>
                {activeFaq === idx ? <ChevronUp className="w-5 h-5 text-emerald-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
              </button>
              {activeFaq === idx && (
                <div className="px-6 pb-5 text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-tr from-emerald-950 via-slate-950 to-teal-950 border-t border-emerald-900/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-['Playfair_Display',serif] text-white">
            Ready to Transform Your Restaurant?
          </h2>
          <p className="mt-4 text-slate-300 text-lg max-w-2xl mx-auto">
            Join hundreds of modern restaurants and cafés running smarter with Elvora. Start your free trial today.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenAuth('register')}
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-emerald-600/30 transition hover:scale-105"
            >
              Get Started Free Now
            </button>
            <button
              onClick={() => setCurrentView('demo')}
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-2xl font-bold text-base border border-slate-800 transition"
            >
              Request Custom Demo
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
