import React from 'react';
import { ShieldCheck, Lock, FileText, CheckCircle2 } from 'lucide-react';

interface LegalViewProps {
  setCurrentView: (view: string) => void;
}

export const LegalView: React.FC<LegalViewProps> = ({ setCurrentView }) => {
  return (
    <div className="bg-slate-950 text-slate-100 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-6">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Compliance & Legal</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Playfair_Display',serif] tracking-tight">
            Privacy Policy & Terms of Service
          </h1>
          <p className="mt-4 text-slate-300 text-sm">
            Last updated: December 2026. Elvora Technologies Pvt. Ltd., Kathmandu, Nepal.
          </p>
        </div>

        {/* Privacy Policy */}
        <div className="bg-slate-900/80 p-8 sm:p-10 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
            <Lock className="w-6 h-6 text-emerald-400" />
            <h3 className="text-2xl font-bold text-white font-['Playfair_Display',serif]">Privacy Policy</h3>
          </div>
          <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
            <p>
              At Elvora, we take your restaurant data security and customer privacy with utmost seriousness. This Privacy Policy describes how we collect, use, and protect information when you use our cloud POS and management platform.
            </p>
            <h4 className="text-white font-bold text-base pt-2">1. Information We Collect</h4>
            <p>
              We collect restaurant business profiles, employee credentials, menu inventories, table layouts, and sales transaction logs necessary for operating the SaaS platform and complying with Inland Revenue Department (IRD) Nepal tax reporting standards.
            </p>
            <h4 className="text-white font-bold text-base pt-2">2. Data Security & Encryption</h4>
            <p>
              All data transmitted between your POS terminals, mobile devices, and our cloud database is protected using industry-standard TLS encryption. Database records are backed up automatically and stored in secure cloud infrastructure with strict tenant isolation.
            </p>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="bg-slate-900/80 p-8 sm:p-10 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
            <FileText className="w-6 h-6 text-amber-400" />
            <h3 className="text-2xl font-bold text-white font-['Playfair_Display',serif]">Terms & Conditions</h3>
          </div>
          <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
            <p>
              By accessing or subscribing to Elvora, you agree to be bound by these Terms of Service. If you are registering on behalf of a restaurant or corporate entity, you represent that you have authority to bind that entity.
            </p>
            <h4 className="text-white font-bold text-base pt-2">1. Subscription & Free Trial</h4>
            <p>
              Elvora offers 14-day free trials on Standard and Premium tiers. Upon trial expiration, continued access requires active subscription payment in NPR or equivalent currency.
            </p>
            <h4 className="text-white font-bold text-base pt-2">2. Acceptable Use</h4>
            <p>
              You agree not to misuse the platform, attempt unauthorized access to other restaurant tenant data, or violate local tax and labor laws in your operating jurisdiction.
            </p>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => setCurrentView('home')}
            className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-xl font-bold text-sm border border-slate-700 transition"
          >
            Return to Home
          </button>
        </div>

      </div>
    </div>
  );
};
