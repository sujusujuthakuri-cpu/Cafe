import React, { useState } from 'react';
import { Check, Sparkles, ShieldCheck, ArrowRight, Zap, Award } from 'lucide-react';

interface PricingViewProps {
  onOpenAuth: (mode: 'register') => void;
  setCurrentView: (view: string) => void;
}

export const PricingView: React.FC<PricingViewProps> = ({ onOpenAuth, setCurrentView }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const plans = [
    {
      category: 'Standard',
      badge: 'Essential Restaurant Suite',
      description: 'Ideal for single-location restaurants, cafés, and bakeries getting started with professional automation.',
      priceNPR: billingCycle === 'monthly' ? 4999 : 49990,
      priceUSD: billingCycle === 'monthly' ? '$39' : '$399',
      period: billingCycle === 'monthly' ? 'per month' : 'per year (2 months free)',
      features: [
        'Lightning-Fast Smart POS',
        'Table Management & Floor Plan',
        'QR Digital Menu & Table Ordering',
        'Kitchen Display System (KDS)',
        'Inventory Stock Tracking & Alerts',
        '13% VAT & Service Charge Invoicing',
        'Standard Email & Chat Support',
        '1 Branch Included'
      ],
      popular: false,
      color: 'border-slate-800 bg-slate-900/80'
    },
    {
      category: 'Premium',
      badge: 'Advanced Multi-Branch SaaS',
      description: 'Built for scaling restaurant groups, fine dining establishments, and hotels needing advanced analytics and multi-outlet control.',
      priceNPR: billingCycle === 'monthly' ? 8999 : 89990,
      priceUSD: billingCycle === 'monthly' ? '$69' : '$699',
      period: billingCycle === 'monthly' ? 'per month' : 'per year (2 months free)',
      features: [
        'Everything in Standard Plan, plus:',
        'Multi-Branch Management (Unlimited outlets)',
        'Supplier Ledger & Purchase Orders',
        'AI Menu & Recipe Cost Optimizer',
        'Advanced P&L & Financial Analytics',
        'Employee Roles, Payroll & Attendance',
        'Dedicated Account Manager & VIP Support',
        'Custom API & Hardware Integration'
      ],
      popular: true,
      color: 'border-emerald-500/50 bg-gradient-to-b from-slate-900 via-emerald-950/20 to-slate-900'
    }
  ];

  return (
    <div className="bg-slate-950 text-slate-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Transparent & Predictable Pricing</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-['Playfair_Display',serif] tracking-tight">
            Plans Built for Every Restaurant Size
          </h1>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed">
            No hidden fees. Start with a 14-day free trial. Cancel or upgrade anytime.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="mt-10 inline-flex items-center p-1.5 bg-slate-900 rounded-2xl border border-slate-800">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition ${
                billingCycle === 'monthly'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-2 ${
                billingCycle === 'annual'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full font-extrabold">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={`relative rounded-3xl border p-8 sm:p-10 flex flex-col justify-between transition-all ${plan.color}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                  Most Popular Choice
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">{plan.badge}</span>
                  <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">{plan.category} Tier</span>
                </div>

                <h3 className="text-3xl font-extrabold text-white font-['Playfair_Display',serif]">{plan.category} Plan</h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">{plan.description}</p>

                <div className="mt-8 pb-6 border-b border-slate-800">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-extrabold text-white">NPR {plan.priceNPR.toLocaleString()}</span>
                    <span className="text-sm text-slate-400">/ {plan.period}</span>
                  </div>
                  <p className="mt-1 text-xs text-emerald-400">Approx. {plan.priceUSD} USD / equivalent</p>
                </div>

                <div className="mt-8 space-y-4">
                  <p className="text-xs font-bold tracking-wider uppercase text-slate-300">What's included:</p>
                  <ul className="space-y-3 text-sm text-slate-300">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10">
                <button
                  onClick={() => onOpenAuth('register')}
                  className={`w-full py-4 rounded-2xl font-bold text-base transition shadow-lg flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-600/30'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Start 14-Day Free Trial
                </button>
                <p className="mt-3 text-center text-xs text-slate-500">No credit card required. Instant setup.</p>
              </div>

            </div>
          ))}
        </div>

        {/* Enterprise Callout */}
        <div className="mt-16 max-w-4xl mx-auto bg-slate-900/60 p-8 rounded-3xl border border-slate-800 text-center flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h4 className="text-xl font-bold text-white">Need custom enterprise deployment or multi-country franchise setups?</h4>
            <p className="text-sm text-slate-400 mt-1">We offer custom SLA guarantees, on-premise servers, and dedicated account managers.</p>
          </div>
          <button
            onClick={() => setCurrentView('contact')}
            className="shrink-0 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-bold text-sm border border-slate-700 transition"
          >
            Contact Sales Team
          </button>
        </div>

      </div>
    </div>
  );
};
