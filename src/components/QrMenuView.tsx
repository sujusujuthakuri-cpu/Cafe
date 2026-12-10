import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Phone,
  ShoppingBag,
  Plus,
  Minus,
  CheckCircle2,
  ArrowLeft,
  Utensils,
  MessageCircle,
  ExternalLink,
  Clock,
  Sparkles,
} from 'lucide-react';
import { sortTablesByNumber } from '../utils/tableFormat';

interface QrMenuViewProps {
  initialTableId?: string | null;
  initialTableName?: string | null;
  onBackToDashboard?: () => void;
  onBackToHome?: () => void;
}

export const QrMenuView: React.FC<QrMenuViewProps> = ({
  initialTableId,
  initialTableName,
  onBackToDashboard,
  onBackToHome,
}) => {
  const [restaurant, setRestaurant] = useState<any>(null);
  const [menu, setMenu] = useState<any[]>([]);
  const [tables, setTables] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTableId, setSelectedTableId] = useState<string>(initialTableId || '');
  const [selectedTableName, setSelectedTableName] = useState<string>(initialTableName || '');
  const [customerName, setCustomerName] = useState<string>('');
  const [cart, setCart] = useState<Array<any>>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [placedOrder, setPlacedOrder] = useState<any>(null);

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const res = await fetch('/api/public/qr-menu');
        const data = await res.json();
        const savedCafe = localStorage.getItem('elvora_cafe_name');
        const savedLocation = localStorage.getItem('elvora_cafe_location');
        const savedWhatsapp = localStorage.getItem('elvora_cafe_whatsapp');
        const savedMaps = localStorage.getItem('elvora_cafe_maps_url');

        const mergedRestaurant = {
          ...(data.restaurant || {}),
          name: savedCafe || data.restaurant?.name || 'ELVORA Café & Kitchen',
          address: savedLocation || data.restaurant?.address || 'Durbar Marg, Kathmandu',
          whatsapp: savedWhatsapp || data.restaurant?.whatsapp || '+977-9801122334',
          mapsUrl: savedMaps || data.restaurant?.mapsUrl || '',
        };

        setRestaurant(mergedRestaurant);
        setMenu(data.menu || []);
        setTables(data.tables || []);

        if (initialTableId && data.tables) {
          const matched = data.tables.find((t: any) => t.id === initialTableId);
          if (matched) {
            setSelectedTableId(matched.id);
            setSelectedTableName(matched.name);
          }
        }
      } catch (err) {
        console.error('Failed to load QR menu:', err);
      } finally {
        setLoading(false);
      }
    };
    loadMenu();
  }, [initialTableId]);

  const categories = ['All', ...Array.from(new Set(menu.map((m) => m.category).filter(Boolean)))];
  const filteredMenu =
    selectedCategory === 'All'
      ? menu
      : menu.filter((m) => m.category === selectedCategory);

  const updateCartQty = (item: any, delta: number) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (!existing && delta > 0) {
        return [...prev, { ...item, quantity: 1 }];
      }
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((c) => c.id !== item.id);
      }
      return prev.map((c) => (c.id === item.id ? { ...c, quantity: nextQty } : c));
    });
  };

  const getQty = (itemId: string) =>
    cart.find((c) => c.id === itemId)?.quantity || 0;

  const subtotal = cart.reduce((acc, c) => acc + (c.price || 0) * (c.quantity || 1), 0);
  const totalItems = cart.reduce((acc, c) => acc + (c.quantity || 1), 0);

  const whatsappDigits = (restaurant?.whatsapp || restaurant?.phone || '+9779801122334').replace(/\D/g, '');
  const activeTableLabel = selectedTableName || 'Walk-In / QR Order';

  const whatsappMessage = encodeURIComponent(
    `Namaste ${restaurant?.name || 'ELVORA'}!\n` +
      `Table: ${activeTableLabel}\n` +
      (customerName ? `Guest: ${customerName}\n` : '') +
      (cart.length > 0
        ? `Order Items:\n` +
          cart.map((c) => `- ${c.quantity}x ${c.name} (Rs. ${c.price * c.quantity})`).join('\n') +
          `\nTotal: Rs. ${subtotal}`
        : `I would like to inquire about your menu.`)
  );
  const whatsappHref = `https://wa.me/${whatsappDigits}?text=${whatsappMessage}`;

  const mapsHref =
    restaurant?.mapsUrl && restaurant.mapsUrl.trim()
      ? restaurant.mapsUrl.trim()
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${restaurant?.name || ''} ${restaurant?.address || 'Kathmandu Nepal'}`
        )}`;

  const handlePlaceOrder = async () => {
    if (cart.length === 0 || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tableId: selectedTableId || null,
          tableName: activeTableLabel,
          type: selectedTableId ? 'Dine-In' : 'Takeaway',
          source: 'QR-Menu',
          items: cart,
          customerName: customerName.trim() || 'QR Guest',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setPlacedOrder(data.order);
        setCart([]);
      }
    } catch (err) {
      console.error('QR order submission failed:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-700 font-semibold text-sm">
        Loading Digital Menu...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-36 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Preview / Navigation Bar if opened inside App */}
      {(onBackToDashboard || onBackToHome) && (
        <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="font-semibold">Live Customer QR Digital Menu</span>
          </div>
          {onBackToDashboard ? (
            <button
              onClick={onBackToDashboard}
              className="bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Dashboard</span>
            </button>
          ) : (
            <button
              onClick={onBackToHome}
              className="bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
          )}
        </div>
      )}

      {/* Café Header Banner */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-3xl mx-auto px-4 py-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl overflow-hidden border border-slate-200 bg-white shrink-0 shadow-xs">
                <img
                  src="/assets/aistudio/file_00000000d04082119d890275e8ba3027_06f1040b.png"
                  alt="Café Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 font-['Playfair_Display',serif] leading-tight">
                  {restaurant?.name || 'ELVORA Café & Kitchen'}
                </h1>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-0.5">
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-600 hover:text-[#C8102E] font-medium"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#C8102E] shrink-0" />
                    <span>{restaurant?.address || 'Kathmandu, Nepal'}</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                  {restaurant?.whatsapp && (
                    <a
                      href={`https://wa.me/${whatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-semibold"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>WhatsApp: {restaurant.whatsapp}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <span className="px-3 py-1.5 rounded-xl bg-red-50 text-[#C8102E] border border-red-200 text-xs font-extrabold shrink-0">
              {selectedTableName || 'Digital Menu'}
            </span>
          </div>

          {/* Table Selector + WhatsApp Quick Action */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <select
              value={selectedTableId}
              onChange={(e) => {
                const tid = e.target.value;
                setSelectedTableId(tid);
                const found = tables.find((t) => t.id === tid);
                setSelectedTableName(found ? found.name : '');
              }}
              aria-label="Select Table"
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 flex-1 min-w-[160px]"
            >
              <option value="">Walk-In / Takeaway</option>
              {sortTablesByNumber(tables).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.seats} Seats)
                </option>
              ))}
            </select>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Order</span>
            </a>

            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C8102E]" />
              <span>Directions</span>
            </a>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? 'bg-[#C8102E] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 pt-6 space-y-6">
        {/* Order Confirmation Card */}
        {placedOrder && (
          <div className="bg-emerald-600 text-white rounded-3xl p-6 shadow-lg space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-amber-200 shrink-0" />
                <div>
                  <h2 className="text-lg font-extrabold">Order Sent to Kitchen!</h2>
                  <p className="text-xs text-emerald-100">
                    Order #{placedOrder.id} • {placedOrder.tableName} • Rs. {Math.round(placedOrder.subtotal || 0)}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setPlacedOrder(null)}
                className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg font-bold"
              >
                Order More
              </button>
            </div>
            <p className="text-xs text-emerald-50">
              Our kitchen has received your order and will prepare it shortly.
            </p>
          </div>
        )}

        {/* Menu List */}
        {filteredMenu.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-2">
            <Utensils className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-bold text-slate-700">No dishes available in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredMenu.map((item) => {
              const qty = getQty(item.id);
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="h-44 w-full bg-slate-100 relative overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 bg-white/95 text-[#C8102E] text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase shadow-xs">
                        {item.category}
                      </span>
                    </div>
                    <div className="p-4 space-y-1.5">
                      <h3 className="font-extrabold text-sm text-slate-900">{item.name}</h3>
                      <p className="text-xs text-slate-500 line-clamp-2">{item.description}</p>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
                        <Clock className="w-3 h-3" />
                        <span>{item.prepTime || '15 mins'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="font-extrabold text-base text-slate-900">
                      Rs. {item.price}
                    </span>

                    {qty === 0 ? (
                      <button
                        onClick={() => updateCartQty(item, 1)}
                        className="bg-[#C8102E] hover:bg-red-700 text-white px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1 transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1">
                        <button
                          onClick={() => updateCartQty(item, -1)}
                          className="w-7 h-7 rounded-lg bg-white text-slate-800 flex items-center justify-center shadow-2xs"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-extrabold w-5 text-center">{qty}</span>
                        <button
                          onClick={() => updateCartQty(item, 1)}
                          className="w-7 h-7 rounded-lg bg-[#C8102E] text-white flex items-center justify-center shadow-2xs"
                          aria-label={`Add one more ${item.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Sticky Cart & Checkout Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-2xl p-4">
          <div className="max-w-3xl mx-auto space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Name (Optional)"
                className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 flex-1"
              />
              <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
                <span className="text-slate-500 font-semibold">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'}
                </span>
                <span className="font-extrabold text-base text-[#C8102E]">
                  Rs. {subtotal}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                onClick={handlePlaceOrder}
                disabled={submitting}
                className="bg-[#C8102E] hover:bg-red-700 disabled:opacity-50 text-white py-3 rounded-xl font-bold text-xs shadow-md flex items-center justify-center gap-2 transition"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{submitting ? 'Sending Order...' : 'Place Order to Kitchen'}</span>
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold text-xs shadow-md flex items-center justify-center gap-2 transition"
              >
                <Phone className="w-4 h-4" />
                <span>Send Order via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
