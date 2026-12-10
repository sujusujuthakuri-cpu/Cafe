import React from 'react';
import { UtensilsCrossed, Sparkles, ShieldCheck, Award, Heart, Globe, Target, Compass } from 'lucide-react';

interface AboutViewProps {
  setCurrentView: (view: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ setCurrentView }) => {
  return (
    <div className="bg-slate-950 text-slate-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>About Elvora Technologies</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-['Playfair_Display',serif] tracking-tight">
            Empowering the Hospitality Industry with World-Class Software
          </h1>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed">
            Founded in Kathmandu, Elvora was built to bridge the gap between complex restaurant operations and intuitive, lightning-fast cloud technology.
          </p>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          
          <div className="bg-slate-900/80 p-10 rounded-3xl border border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 font-['Playfair_Display',serif]">Our Mission</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              To provide every restaurant, café, and hotel owner with an uncompromising, professional-grade SaaS management platform that streamlines POS, inventory, VAT invoicing, and guest relations while maximizing profitability.
            </p>
          </div>

          <div className="bg-slate-900/80 p-10 rounded-3xl border border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-400 mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 font-['Playfair_Display',serif]">Our Vision</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              To become the leading global hospitality management ecosystem rooted in South Asia, setting new standards for speed, reliability, tax compliance, and multi-branch intelligence.
            </p>
          </div>

        </div>

        {/* Why Choose Elvora */}
        <div className="bg-gradient-to-tr from-slate-900 via-slate-950 to-emerald-950 p-10 sm:p-16 rounded-3xl border border-slate-800 mb-20">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-extrabold font-['Playfair_Display',serif] text-white mb-6">
              Built for Nepali Hospitality & Beyond
            </h3>
            <p className="text-slate-300 text-base leading-relaxed mb-8">
              Whether you run a cozy momo corner in Thamel, a luxury rooftop lounge in Durbar Marg, or a multi-branch resort in Pokhara, Elvora adapts instantly to your workflow with 13% IRD VAT compliance, NPR currency, offline resilience, and multilingual readiness.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-emerald-400">
              <span className="flex items-center gap-2"><ShieldCheck className="w-5 h-5" /> 99.9% Cloud Uptime</span>
              <span className="flex items-center gap-2"><Heart className="w-5 h-5" /> 24/7 Local Support</span>
              <span className="flex items-center gap-2"><Globe className="w-5 h-5" /> Multi-Branch Ready</span>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <button
            onClick={() => setCurrentView('contact')}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-emerald-600/30 transition"
          >
            Get in Touch With Us
          </button>
        </div>

      </div>
    </div>
  );
};
