import React from 'react';
import { 
  Zap, Utensils, QrCode, ShoppingCart, Layers, 
  Package, Truck, Users, MessageSquare, Receipt, 
  UserCheck, Store, BarChart3, FileText, ArrowRight, Sparkles 
} from 'lucide-react';

interface FeaturesViewProps {
  onOpenAuth: (mode: 'register') => void;
  setCurrentView: (view: string) => void;
}

export const FeaturesView: React.FC<FeaturesViewProps> = ({ onOpenAuth, setCurrentView }) => {
  const featuresList = [
    {
      icon: <Zap className="w-6 h-6 text-emerald-400" />,
      title: '1. Smart POS',
      description: 'Lightning-fast touch-optimized point of sale. Handle dine-in, takeaway, and delivery orders with split bills, custom discounts, and instant receipt printing.'
    },
    {
      icon: <Utensils className="w-6 h-6 text-amber-400" />,
      title: '2. Table Management',
      description: 'Visual floor plan of indoor, rooftop, garden, and VIP booths. Track table status (Available, Occupied, Reserved, Billed) in real time.'
    },
    {
      icon: <QrCode className="w-6 h-6 text-teal-400" />,
      title: '3. QR Digital Menu',
      description: 'Contactless table QR code ordering. Guests scan, browse gorgeous high-resolution menus, customize dishes, and order instantly.'
    },
    {
      icon: <ShoppingCart className="w-6 h-6 text-blue-400" />,
      title: '4. Online Ordering',
      description: 'Integrated web ordering system for home delivery and pickups. Manage order statuses and delivery rider dispatches effortlessly.'
    },
    {
      icon: <Layers className="w-6 h-6 text-purple-400" />,
      title: '5. Kitchen Display System (KDS)',
      description: 'Paperless kitchen workflows. Orders appear on kitchen screens with audio alerts, color-coded urgency timers, and item status updates.'
    },
    {
      icon: <Package className="w-6 h-6 text-rose-400" />,
      title: '6. Inventory Management',
      description: 'Real-time stock deduction with every order. Automated low-stock reorder alerts, recipe costing, and raw material tracking.'
    },
    {
      icon: <Truck className="w-6 h-6 text-indigo-400" />,
      title: '7. Supplier Management',
      description: 'Maintain vendor directories, purchase orders, delivery challans, and accounts payable ledger in one unified place.'
    },
    {
      icon: <Users className="w-6 h-6 text-cyan-400" />,
      title: '8. Customer Management (CRM)',
      description: 'Build guest profiles, track visit history, favorite dishes, and launch targeted loyalty rewards and SMS/WhatsApp promotions.'
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-yellow-400" />,
      title: '9. Customer Feedback',
      description: 'Digital rating and feedback collection via receipts and QR menus to resolve guest issues instantly and boost satisfaction.'
    },
    {
      icon: <Receipt className="w-6 h-6 text-emerald-400" />,
      title: '10. Billing & Invoicing (VAT 13%)',
      description: 'Fully compliant with IRD Nepal standards. Automated 13% VAT calculation, service charge splits, and professional tax invoices.'
    },
    {
      icon: <UserCheck className="w-6 h-6 text-amber-400" />,
      title: '11. Employee Management',
      description: 'Staff directory, role-based access control (Admin, Cashier, Chef, Waiter), attendance tracking, and payroll summaries.'
    },
    {
      icon: <Store className="w-6 h-6 text-blue-400" />,
      title: '12. Multi-Branch Management',
      description: 'Manage multiple restaurant outlets across Kathmandu, Pokhara, Lalitpur, or worldwide from a single master dashboard.'
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-purple-400" />,
      title: '13. Sales & Financial Analytics',
      description: 'Deep insights into peak hours, top-selling dishes, category revenue, profit margins, and daily cash flow statements.'
    },
    {
      icon: <FileText className="w-6 h-6 text-rose-400" />,
      title: '14. Reports & Business Insights',
      description: 'One-click exportable reports for P&L, VAT auditing, inventory consumption, and staff performance summaries.'
    }
  ];

  return (
    <div className="bg-slate-950 text-slate-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Complete Feature Breakdown</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-['Playfair_Display',serif] tracking-tight">
            Designed for Maximum Restaurant Efficiency
          </h1>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed">
            Every module in Elvora is engineered to save time, eliminate waste, and increase your profit margins.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((f, idx) => (
            <div 
              key={idx}
              className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 hover:border-emerald-500/50 transition duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.description}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-emerald-400 font-semibold">
                <span>Included in Elvora SaaS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-20 bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 p-10 rounded-3xl border border-emerald-900/30 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold font-['Playfair_Display',serif] text-white">
            Ready to experience these features live?
          </h3>
          <p className="mt-3 text-slate-300 text-sm max-w-xl mx-auto">
            Test drive the full Elvora SaaS platform and POS dashboard right now with our interactive simulation.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setCurrentView('dashboard')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-emerald-600/30 transition"
            >
              Open SaaS Dashboard & POS
            </button>
            <button
              onClick={() => onOpenAuth('register')}
              className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3.5 rounded-xl font-bold text-sm border border-slate-800 transition"
            >
              Start Free Trial
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
