import React from 'react';
import { UtensilsCrossed, Phone, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center bg-white">
                <img 
                  src="/assets/aistudio/file_00000000d04082119d890275e8ba3027_06f1040b.png" 
                  alt="ELVORA Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white font-['Playfair_Display',serif]">
                ELVORA
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              The premier restaurant and café management SaaS platform. Empowering hospitality businesses with lightning-fast POS, KDS, QR digital menus, and multi-branch analytics.
            </p>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Durbar Marg, Kathmandu, Nepal</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>+977-1-4221199 / +977-9801122334</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>support@elvora.com.np</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setCurrentView('features')} className="hover:text-emerald-400 transition">Smart POS</button></li>
              <li><button onClick={() => setCurrentView('features')} className="hover:text-emerald-400 transition">Kitchen Display (KDS)</button></li>
              <li><button onClick={() => setCurrentView('features')} className="hover:text-emerald-400 transition">QR Digital Menu</button></li>
              <li><button onClick={() => setCurrentView('features')} className="hover:text-emerald-400 transition">Table Management</button></li>
              <li><button onClick={() => setCurrentView('features')} className="hover:text-emerald-400 transition">Inventory & Stock</button></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setCurrentView('about')} className="hover:text-emerald-400 transition">About Us</button></li>
              <li><button onClick={() => setCurrentView('pricing')} className="hover:text-emerald-400 transition">Pricing & Plans</button></li>
              <li><button onClick={() => setCurrentView('demo')} className="hover:text-emerald-400 transition">Request Demo</button></li>
              <li><button onClick={() => setCurrentView('contact')} className="hover:text-emerald-400 transition">Contact Us</button></li>
              <li><button onClick={() => setCurrentView('dashboard')} className="hover:text-emerald-400 transition text-emerald-400 font-medium">SaaS Login</button></li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Compliance</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setCurrentView('legal')} className="hover:text-emerald-400 transition">Privacy Policy</button></li>
              <li><button onClick={() => setCurrentView('legal')} className="hover:text-emerald-400 transition">Terms & Conditions</button></li>
              <li><button onClick={() => setCurrentView('legal')} className="hover:text-emerald-400 transition">VAT Compliance (13%)</button></li>
              <li><button onClick={() => setCurrentView('legal')} className="hover:text-emerald-400 transition">Security & Data Privacy</button></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Elvora Technologies Pvt. Ltd. All rights reserved. Designed for Nepal & Global Hospitality.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => setCurrentView('legal')} className="hover:text-slate-400 transition">Privacy</button>
            <button onClick={() => setCurrentView('legal')} className="hover:text-slate-400 transition">Terms</button>
            <button onClick={() => setCurrentView('contact')} className="hover:text-slate-400 transition">Support</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
