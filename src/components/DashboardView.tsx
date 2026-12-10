import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, ShoppingCart, Layers, QrCode, Package, 
  Users, BarChart3, Settings, Store, Sparkles, LogOut, 
  Plus, Check, Clock, AlertTriangle, Printer, Search, ArrowRight,
  DollarSign, CheckCircle2, ChevronRight, RefreshCw, Send, ShieldCheck,
  FileText, Truck, DollarSign as CashIcon, Trash2, Bell, Shield, Calendar,
  UserCheck, ClipboardList, Utensils, Grid, Edit3, X, Sliders, Menu as MenuIcon,
  TrendingUp, ArrowUpRight, ArrowDownRight, Eye, EyeOff, HelpCircle, BookOpen, Info, Image as ImageIcon, CheckCircle,
  Upload, Camera, ImagePlus, Palette, Sun, Moon, Volume2, VolumeX, MapPin, MessageCircle, Copy, Download, ExternalLink, Phone
} from 'lucide-react';
import QRCode from 'qrcode';
import {
  announceOrderReadyInNepali,
  announceOrderPreparingInNepali,
  announceCustomerOrderInNepali,
  buildNepaliOrderAnnouncement,
  buildNepaliCustomerOrderAnnouncement,
  NEPALI_VOICE_PRESETS,
  type NepaliVoiceName,
  getSavedNepaliVoice,
  setSavedNepaliVoice,
} from '../utils/nepaliVoice';
import {
  extractTableNumberFromName,
  extractZoneFromName,
  formatTableDisplayName,
  getNextTableNumber,
  sortTablesByNumber,
} from '../utils/tableFormat';

export interface ElvoraTheme {
  id: string;
  name: string;
  subtitle: string;
  dotColor: string;
  primaryHex: string;
  primaryBg: string;
  primaryHover: string;
  primaryText: string;
  lightBg: string;
  badgeBg: string;
  badgeText: string;
  borderAccent: string;
  ringAccent: string;
  shadowAccent: string;
}

export const ELVORA_THEMES: ElvoraTheme[] = [
  {
    id: 'crimson',
    name: 'Crimson Royal',
    subtitle: 'Signature ELVORA Deep Red & Charcoal',
    dotColor: '#C8102E',
    primaryHex: '#C8102E',
    primaryBg: 'bg-[#C8102E]',
    primaryHover: 'hover:bg-red-700',
    primaryText: 'text-[#C8102E]',
    lightBg: 'bg-red-50',
    badgeBg: 'bg-red-50',
    badgeText: 'text-[#C8102E]',
    borderAccent: 'border-red-200',
    ringAccent: 'ring-[#C8102E]/30',
    shadowAccent: 'shadow-[#C8102E]/25',
  },
  {
    id: 'emerald',
    name: 'Emerald Bistro',
    subtitle: 'Botanical & Organic Fresh Gourmet Green',
    dotColor: '#059669',
    primaryHex: '#059669',
    primaryBg: 'bg-emerald-600',
    primaryHover: 'hover:bg-emerald-700',
    primaryText: 'text-emerald-600',
    lightBg: 'bg-emerald-50',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-700',
    borderAccent: 'border-emerald-200',
    ringAccent: 'ring-emerald-600/30',
    shadowAccent: 'shadow-emerald-600/25',
  },
  {
    id: 'saffron',
    name: 'Saffron & Amber Gold',
    subtitle: 'Warm Himalayan Spices & Rich Gold',
    dotColor: '#D97706',
    primaryHex: '#D97706',
    primaryBg: 'bg-amber-600',
    primaryHover: 'hover:bg-amber-700',
    primaryText: 'text-amber-600',
    lightBg: 'bg-amber-50',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-700',
    borderAccent: 'border-amber-200',
    ringAccent: 'ring-amber-600/30',
    shadowAccent: 'shadow-amber-600/25',
  },
  {
    id: 'sapphire',
    name: 'Sapphire Modern',
    subtitle: 'Deep High-Tech Indigo & Clean Royal Blue',
    dotColor: '#2563EB',
    primaryHex: '#2563EB',
    primaryBg: 'bg-blue-600',
    primaryHover: 'hover:bg-blue-700',
    primaryText: 'text-blue-600',
    lightBg: 'bg-blue-50',
    badgeBg: 'bg-blue-50',
    badgeText: 'text-blue-700',
    borderAccent: 'border-blue-200',
    ringAccent: 'ring-blue-600/30',
    shadowAccent: 'shadow-blue-600/25',
  },
  {
    id: 'amethyst',
    name: 'Amethyst Luxury',
    subtitle: 'Velvet Royal Plum & Fine Dining Purple',
    dotColor: '#9333EA',
    primaryHex: '#9333EA',
    primaryBg: 'bg-purple-600',
    primaryHover: 'hover:bg-purple-700',
    primaryText: 'text-purple-600',
    lightBg: 'bg-purple-50',
    badgeBg: 'bg-purple-50',
    badgeText: 'text-purple-700',
    borderAccent: 'border-purple-200',
    ringAccent: 'ring-purple-600/30',
    shadowAccent: 'shadow-purple-600/25',
  },
  {
    id: 'obsidian',
    name: 'Obsidian Midnight',
    subtitle: 'Prestige Dark Slate & Onyx Carbon',
    dotColor: '#0F172A',
    primaryHex: '#0F172A',
    primaryBg: 'bg-slate-900',
    primaryHover: 'hover:bg-slate-800',
    primaryText: 'text-slate-900',
    lightBg: 'bg-slate-100',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-900',
    borderAccent: 'border-slate-300',
    ringAccent: 'ring-slate-900/30',
    shadowAccent: 'shadow-slate-900/25',
  }
];

interface DashboardViewProps {
  user: any;
  onUpdateUser?: (user: any) => void;
  onLogout: () => void;
  setCurrentView: (view: string) => void;
  onPreviewQrMenu?: (tableId?: string | null, tableName?: string | null) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ user, onUpdateUser, onLogout, setCurrentView, onPreviewQrMenu }) => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [showRevenue, setShowRevenue] = useState(true);
  const [kdsFilter, setKdsFilter] = useState<'Pending' | 'Preparing' | 'Ready' | 'Completed' | 'All'>('Pending');
  const [kdsSoundEnabled, setKdsSoundEnabled] = useState<boolean>(() => localStorage.getItem('elvora_kds_sound') !== 'false');
  const [nepaliVoice, setNepaliVoice] = useState<NepaliVoiceName>(() => getSavedNepaliVoice());
  const [readyAnnouncement, setReadyAnnouncement] = useState<{
    id: string;
    tableName: string;
    displayNepali: string;
    romanizedText: string;
    status: 'NewOrder' | 'Preparing' | 'Ready' | 'Completed';
    items?: any[];
  } | null>(null);
  const announcementTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const knownOrderIdsRef = useRef<Set<string>>(new Set());
  const ordersInitializedRef = useRef<boolean>(false);
  const [qrModalTarget, setQrModalTarget] = useState<{
    tableId?: string | null;
    tableName: string;
    url: string;
    dataUrl: string;
  } | null>(null);

  // App Data States
  const [summary, setSummary] = useState<any>(null);
  const [menu, setMenu] = useState<any[]>([]);
  const [tables, setTables] = useState<any[]>([]);
  const [reservations, setReservations] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [inventory, setInventory] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [purchases, setPurchases] = useState<any[]>([]);
  const [finance, setFinance] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [staff, setStaff] = useState<any[]>([]);
  const [restaurant, setRestaurant] = useState<any>(null);
  
  // Theme state with localStorage persistence
  const [themeId, setThemeId] = useState<string>(() => {
    return localStorage.getItem('elvora_theme') || 'crimson';
  });
  const [themePickerOpen, setThemePickerOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('elvora_dark_mode') === 'true';
  });

  const currentTheme = ELVORA_THEMES.find(t => t.id === themeId) || ELVORA_THEMES[0];

  const handleSelectTheme = (id: string) => {
    setThemeId(id);
    localStorage.setItem('elvora_theme', id);
    setThemePickerOpen(false);
    const selected = ELVORA_THEMES.find(t => t.id === id);
    showSuccess(`Color theme updated to ${selected?.name || id}!`);
  };

  const toggleDarkMode = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    localStorage.setItem('elvora_dark_mode', String(nextDark));
    showSuccess(nextDark ? 'Midnight Dark Mode activated!' : 'Clean Light Mode activated!');
  };


  // Modals & Forms
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  // In-App Deletion confirmation state (NO window.confirm which fails in iframes!)
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    endpoint: string;
    id?: string;
    name: string;
    isBulk?: boolean;
  } | null>(null);

  // Edit/Customize state for existing items
  const [editingDish, setEditingDish] = useState<any | null>(null);
  const [editingStaff, setEditingStaff] = useState<any | null>(null);
  const [editingTable, setEditingTable] = useState<{
    id: string;
    tableNumber: string;
    zone: string;
    seats: number;
    status: string;
  } | null>(null);

  // Gallery Categories & Filters
  const [foodGalleryCategory, setFoodGalleryCategory] = useState<string>('All');
  const [staffGalleryCategory, setStaffGalleryCategory] = useState<string>('All');

  const foodCategories = ['All', 'Momo & Appetizers', 'Nepali Thali', 'Grill & BBQ', 'Pizza & Burger', 'Noodles & Biryani', 'Beverages & Chiya', 'Desserts'];

  const foodGalleryPresets = [
    { title: 'Signature Jhol Momo', category: 'Momo & Appetizers', url: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80' },
    { title: 'Crispy Kothey Momo', category: 'Momo & Appetizers', url: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80' },
    { title: 'Steamed Tibetan Momo', category: 'Momo & Appetizers', url: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80' },
    { title: 'Golden Veg Spring Rolls', category: 'Momo & Appetizers', url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80' },
    { title: 'Thakali Non-Veg Set', category: 'Nepali Thali', url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80' },
    { title: 'Samay Baji Newari Set', category: 'Nepali Thali', url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80' },
    { title: 'Traditional Organic Dal Bhat', category: 'Nepali Thali', url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80' },
    { title: 'Charcoal Chicken Sekuwa', category: 'Grill & BBQ', url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80' },
    { title: 'Spicy Buff Choila Grill', category: 'Grill & BBQ', url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80' },
    { title: 'Tandoori Sizzler Platter', category: 'Grill & BBQ', url: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80' },
    { title: 'Signature Smoked BBQ Wings', category: 'Grill & BBQ', url: 'https://images.unsplash.com/photo-1527477378734-71b3e811c586?auto=format&fit=crop&w=600&q=80' },
    { title: 'Artisan Gourmet Burger', category: 'Pizza & Burger', url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
    { title: 'Woodfired Italian Pizza', category: 'Pizza & Burger', url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80' },
    { title: 'Crispy French Fries Bowl', category: 'Pizza & Burger', url: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80' },
    { title: 'Chicken Club Sandwich', category: 'Pizza & Burger', url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80' },
    { title: 'Royal Chicken Dum Biryani', category: 'Noodles & Biryani', url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80' },
    { title: 'Spicy Wok Hakka Chowmein', category: 'Noodles & Biryani', url: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80' },
    { title: 'Himalayan Sherpa Thukpa', category: 'Noodles & Biryani', url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80' },
    { title: 'Himalayan Masala Chiya', category: 'Beverages & Chiya', url: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80' },
    { title: 'Everest Cold Brew Coffee', category: 'Beverages & Chiya', url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80' },
    { title: 'Organic Mango Lassi', category: 'Beverages & Chiya', url: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=600&q=80' },
    { title: 'Molten Chocolate Lava Cake', category: 'Desserts', url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80' },
    { title: 'Warm Gulab Jamun & Ice Cream', category: 'Desserts', url: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80' },
    { title: 'Classic Strawberry Cheesecake', category: 'Desserts', url: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80' },
  ];

  const staffCategories = ['All', 'Chefs & Kitchen', 'Managers & Cashiers', 'Service & Waiters'];

  const staffGalleryPresets = [
    { title: 'Executive Head Chef', category: 'Chefs & Kitchen', url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80' },
    { title: 'Pastry & Dessert Chef', category: 'Chefs & Kitchen', url: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=400&q=80' },
    { title: 'Grill & Line Cook', category: 'Chefs & Kitchen', url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80' },
    { title: 'Front Desk / Cashier', category: 'Managers & Cashiers', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' },
    { title: 'General Restaurant Manager', category: 'Managers & Cashiers', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
    { title: 'Floor Operations Manager', category: 'Managers & Cashiers', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' },
    { title: 'Captain / Head Waiter', category: 'Service & Waiters', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
    { title: 'Hostess & Guest Service', category: 'Service & Waiters', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80' },
    { title: 'Barista & Coffee Specialist', category: 'Service & Waiters', url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80' },
  ];

  // Form states
  const [dishForm, setDishForm] = useState({ 
    name: '', category: 'Momo & Appetizers', price: 380, cost: 150, prepTime: '15 mins', description: '',
    image: foodGalleryPresets[0].url
  });
  const [staffForm, setStaffForm] = useState({
    name: '', role: 'Head Chef', phone: '+977-9841000000', email: 'staff@elvora.com.np', salary: 35000,
    image: staffGalleryPresets[0].url
  });
  const [tableForm, setTableForm] = useState({ tableNumber: '5', zone: 'Garden', seats: 4, status: 'Available' });
  const [customerForm, setCustomerForm] = useState({ name: '', phone: '', email: '' });
  const [inventoryForm, setInventoryForm] = useState({ name: '', category: 'Raw Materials', unit: 'Kg', stock: 50, minStock: 10, costPerUnit: 200, supplier: 'Himalayan Mart' });
  const [expenseForm, setExpenseForm] = useState({ category: 'Utilities', amount: 3500, method: 'Cash', reference: 'BILL-01' });
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    cafeName: localStorage.getItem('elvora_cafe_name') || '',
    phone: '',
    whatsapp: localStorage.getItem('elvora_cafe_whatsapp') || '',
    address: localStorage.getItem('elvora_cafe_location') || '',
    mapsUrl: localStorage.getItem('elvora_cafe_maps_url') || ''
  });

  // POS State
  const [cart, setCart] = useState<any[]>([]);
  const [selectedTable, setSelectedTable] = useState<any>(null);
  const [orderType, setOrderType] = useState<'Dine-In' | 'Takeaway' | 'Delivery'>('Dine-In');
  const [customerName, setCustomerName] = useState('');

  useEffect(() => {
    fetchAllData();
    const poll = setInterval(async () => {
      try {
        const freshOrders = await fetch('/api/orders').then(r => r.json());
        if (Array.isArray(freshOrders)) {
          if (ordersInitializedRef.current) {
            const incoming = freshOrders.find(
              (o: any) => o.status === 'Pending' && !knownOrderIdsRef.current.has(o.id)
            );
            if (incoming) {
              triggerNepaliCustomerOrderAnnouncement(incoming);
            }
          }
          freshOrders.forEach((o: any) => knownOrderIdsRef.current.add(o.id));
          ordersInitializedRef.current = true;
          setOrders(freshOrders);
        }
      } catch {
        // Ignore background poll errors
      }
    }, 5000);
    return () => clearInterval(poll);
  }, []);

  useEffect(() => {
    setProfileForm({
      name: user?.name || restaurant?.ownerName || 'Cafe Owner',
      cafeName: localStorage.getItem('elvora_cafe_name') || restaurant?.name || 'ELVORA Café & Kitchen',
      phone: restaurant?.phone || '',
      whatsapp: localStorage.getItem('elvora_cafe_whatsapp') || restaurant?.whatsapp || '+977-9801122334',
      address: localStorage.getItem('elvora_cafe_location') || restaurant?.address || 'Durbar Marg, Kathmandu',
      mapsUrl: localStorage.getItem('elvora_cafe_maps_url') || restaurant?.mapsUrl || ''
    });
  }, [user, restaurant]);

  const fetchAllData = async () => {
    try {
      const [
        sumRes, menuRes, tabRes, resvRes, ordRes, invRes, 
        supRes, poRes, finRes, custRes, staffRes, restRes
      ] = await Promise.all([
        fetch('/api/analytics/summary').then(r => r.json()),
        fetch('/api/menu').then(r => r.json()),
        fetch('/api/tables').then(r => r.json()),
        fetch('/api/reservations').then(r => r.json()),
        fetch('/api/orders').then(r => r.json()),
        fetch('/api/inventory').then(r => r.json()),
        fetch('/api/suppliers').then(r => r.json()),
        fetch('/api/purchases').then(r => r.json()),
        fetch('/api/finance').then(r => r.json()),
        fetch('/api/customers').then(r => r.json()),
        fetch('/api/staff').then(r => r.json()),
        fetch('/api/restaurant').then(r => r.json()),
      ]);

      setSummary(sumRes);
      setMenu(menuRes);
      setTables(tabRes);
      setReservations(resvRes);
      if (Array.isArray(ordRes)) {
        ordRes.forEach((o: any) => knownOrderIdsRef.current.add(o.id));
        ordersInitializedRef.current = true;
      }
      setOrders(ordRes);
      setInventory(invRes);
      setSuppliers(supRes);
      setPurchases(poRes);
      setFinance(finRes);
      setCustomers(custRes);
      setStaff(staffRes);
      const savedCafe = localStorage.getItem('elvora_cafe_name');
      const savedLocation = localStorage.getItem('elvora_cafe_location');
      const savedWhatsapp = localStorage.getItem('elvora_cafe_whatsapp');
      const savedMaps = localStorage.getItem('elvora_cafe_maps_url');
      setRestaurant({
        ...restRes,
        name: savedCafe || restRes?.name,
        address: savedLocation || restRes?.address,
        whatsapp: savedWhatsapp || restRes?.whatsapp,
        mapsUrl: savedMaps || restRes?.mapsUrl,
      });
    } catch (err) {
      console.error('Failed to fetch data:', err);
    }
  };

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const triggerNepaliOrderAnnouncement = (
    orderId: string,
    tableName: string | undefined,
    status: 'Ready' | 'Completed',
    forceSound = false,
    overrideVoice?: NepaliVoiceName
  ) => {
    const result = announceOrderReadyInNepali(tableName, status, {
      soundEnabled: forceSound || kdsSoundEnabled,
      voiceName: overrideVoice || nepaliVoice,
    });
    setReadyAnnouncement({
      id: orderId,
      tableName: tableName || 'Walk-In',
      displayNepali: result.displayNepali,
      romanizedText: result.romanizedText,
      status,
    });
    if (announcementTimerRef.current) {
      clearTimeout(announcementTimerRef.current);
    }
    announcementTimerRef.current = setTimeout(() => {
      setReadyAnnouncement(null);
    }, 9000);
    return result;
  };

  const triggerNepaliOrderPreparingAnnouncement = (
    orderId: string,
    tableName: string | undefined,
    forceSound = false
  ) => {
    const result = announceOrderPreparingInNepali(tableName, {
      soundEnabled: forceSound || kdsSoundEnabled,
      voiceName: nepaliVoice,
    });
    setReadyAnnouncement({
      id: orderId,
      tableName: tableName || 'Walk-In',
      displayNepali: result.displayNepali,
      romanizedText: result.romanizedText,
      status: 'Preparing',
    });
    if (announcementTimerRef.current) {
      clearTimeout(announcementTimerRef.current);
    }
    announcementTimerRef.current = setTimeout(() => {
      setReadyAnnouncement(null);
    }, 8000);
    return result;
  };

  const triggerNepaliCustomerOrderAnnouncement = (
    order: { id?: string; tableName?: string; customerName?: string; items?: any[]; type?: string },
    forceSound = false
  ) => {
    const result = announceCustomerOrderInNepali(
      {
        tableName: order.tableName,
        customerName: order.customerName,
        items: order.items,
        type: order.type,
      },
      { soundEnabled: forceSound || kdsSoundEnabled, voiceName: nepaliVoice }
    );
    setReadyAnnouncement({
      id: order.id || 'order',
      tableName: order.tableName || 'Walk-In',
      displayNepali: result.displayNepali,
      romanizedText: result.romanizedText,
      status: 'NewOrder',
      items: order.items,
    });
    if (announcementTimerRef.current) {
      clearTimeout(announcementTimerRef.current);
    }
    announcementTimerRef.current = setTimeout(() => {
      setReadyAnnouncement(null);
    }, 10000);
    return result;
  };

  const handleSelectNepaliVoice = (voice: NepaliVoiceName) => {
    setNepaliVoice(voice);
    setSavedNepaliVoice(voice);
    const preset = NEPALI_VOICE_PRESETS.find((p) => p.id === voice);
    const sampleTable = orders[0]?.tableName || 'Table 1 (Indoor VIP)';
    triggerNepaliOrderAnnouncement(orders[0]?.id || 'demo', sampleTable, 'Ready', true, voice);
    showSuccess(`Nepali Voice set to ${preset?.label || voice}`);
  };

  const openQrModal = async (tableId?: string | null, tableName?: string) => {
    const url = `${window.location.origin}/?qr=menu${
      tableId ? `&tableId=${encodeURIComponent(tableId)}` : ''
    }${tableName ? `&tableName=${encodeURIComponent(tableName)}` : ''}`;
    try {
      const dataUrl = await QRCode.toDataURL(url, {
        width: 320,
        margin: 2,
        color: { dark: '#0F172A', light: '#FFFFFF' },
      });
      setQrModalTarget({
        tableId: tableId || null,
        tableName: tableName || 'Digital Menu (All Tables)',
        url,
        dataUrl,
      });
    } catch (err) {
      console.error('QR generation failed:', err);
    }
  };

  const toggleKdsSound = () => {
    const next = !kdsSoundEnabled;
    setKdsSoundEnabled(next);
    localStorage.setItem('elvora_kds_sound', String(next));
    showSuccess(next ? 'Nepali Order Voice & Bell enabled!' : 'Kitchen Voice & Bell muted.');
  };

  const handleOrderStatusUpdate = async (orderId: string, newStatus: string) => {
    const targetOrder = orders.find(o => o.id === orderId);
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));

    let announcementMsg = `Order #${orderId} updated to ${newStatus}!`;
    if (newStatus === 'Preparing') {
      const ann = triggerNepaliOrderPreparingAnnouncement(orderId, targetOrder?.tableName);
      announcementMsg = `${ann.displayNepali} (${ann.romanizedText})`;
    } else if (newStatus === 'Ready' || newStatus === 'Completed') {
      const ann = triggerNepaliOrderAnnouncement(orderId, targetOrder?.tableName, newStatus);
      announcementMsg = `${ann.displayNepali} (${ann.romanizedText})`;
    }

    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if ((await res.json()).success) {
        showSuccess(announcementMsg);
        fetchAllData();
      }
    } catch (err) {
      console.error('Order status update failed:', err);
    }
  };

  const handleSaveProfileAndCafe = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = profileForm.name.trim() || 'Cafe Owner';
    const cleanCafe = profileForm.cafeName.trim() || 'ELVORA Café & Kitchen';
    const cleanAddress = profileForm.address.trim() || 'Kathmandu, Nepal';
    const cleanWhatsapp = profileForm.whatsapp.trim();
    const cleanMaps = profileForm.mapsUrl.trim();

    localStorage.setItem('elvora_cafe_name', cleanCafe);
    localStorage.setItem('elvora_cafe_location', cleanAddress);
    localStorage.setItem('elvora_cafe_whatsapp', cleanWhatsapp);
    localStorage.setItem('elvora_cafe_maps_url', cleanMaps);

    setRestaurant((prev: any) =>
      prev
        ? { ...prev, name: cleanCafe, ownerName: cleanName, phone: profileForm.phone, whatsapp: cleanWhatsapp, address: cleanAddress, mapsUrl: cleanMaps }
        : { name: cleanCafe, ownerName: cleanName, phone: profileForm.phone, whatsapp: cleanWhatsapp, address: cleanAddress, mapsUrl: cleanMaps }
    );

    if (onUpdateUser) {
      onUpdateUser({ ...(user || {}), name: cleanName });
    }

    try {
      await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: user?.id,
          name: cleanName,
          cafeName: cleanCafe,
          phone: profileForm.phone,
          whatsapp: cleanWhatsapp,
          address: cleanAddress,
          mapsUrl: cleanMaps
        })
      });
    } catch (err) {
      console.error('Profile save error:', err);
    }

    setActiveModal(null);
    showSuccess(`Saved! ${cleanCafe} (${cleanAddress})`);
  };

  // Safe in-app delete modal triggers (NO window.confirm!)
  const handleDelete = (endpoint: string, id: string, name: string) => {
    setDeleteConfirm({ isOpen: true, endpoint, id, name, isBulk: false });
  };

  const handleDeleteAll = (endpoint: string, label: string) => {
    setDeleteConfirm({ isOpen: true, endpoint, name: label, isBulk: true });
  };

  const executeDelete = async () => {
    if (!deleteConfirm) return;
    const { endpoint, id, name, isBulk } = deleteConfirm;

    // Immediate optimistic local update
    if (isBulk) {
      if (endpoint === 'menu') setMenu([]);
      else if (endpoint === 'staff') setStaff([]);
      else if (endpoint === 'tables') setTables([]);
      else if (endpoint === 'inventory') setInventory([]);
      else if (endpoint === 'customers') setCustomers([]);
      else if (endpoint === 'finance') setFinance([]);
      else if (endpoint === 'orders') setOrders([]);
    } else if (id) {
      if (endpoint === 'menu') setMenu(prev => prev.filter(m => m.id !== id));
      else if (endpoint === 'staff') setStaff(prev => prev.filter(s => s.id !== id));
      else if (endpoint === 'tables') setTables(prev => prev.filter(t => t.id !== id));
      else if (endpoint === 'inventory') setInventory(prev => prev.filter(i => i.id !== id));
      else if (endpoint === 'customers') setCustomers(prev => prev.filter(c => c.id !== id));
      else if (endpoint === 'finance') setFinance(prev => prev.filter(f => f.id !== id));
      else if (endpoint === 'orders') setOrders(prev => prev.filter(o => o.id !== id));
    }

    setDeleteConfirm(null);

    try {
      const url = `/api/${endpoint}${id ? `/${id}` : ''}`;
      await fetch(url, { method: 'DELETE' });
      showSuccess(isBulk ? `All ${name} cleared successfully!` : `"${name}" deleted successfully!`);
      fetchAllData();
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  // Upload photo from device gallery / local file
  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'dish' | 'staff' | 'editDish' | 'editStaff') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (target === 'dish') {
        setDishForm(prev => ({ ...prev, image: dataUrl }));
      } else if (target === 'staff') {
        setStaffForm(prev => ({ ...prev, image: dataUrl }));
      } else if (target === 'editDish') {
        setEditingDish((prev: any) => prev ? ({ ...prev, image: dataUrl }) : null);
      } else if (target === 'editStaff') {
        setEditingStaff((prev: any) => prev ? ({ ...prev, image: dataUrl }) : null);
      }
      showSuccess('Photo selected from your device gallery!');
    };
    reader.readAsDataURL(file);
  };


  const handleCreateDish = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/menu', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dishForm) });
    if ((await res.json()).success) {
      showSuccess('Food item added from gallery successfully!');
      setActiveModal(null);
      fetchAllData();
    }
  };

  const handleCreateStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/staff', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(staffForm) });
    if ((await res.json()).success) {
      showSuccess('Staff added with gallery photo successfully!');
      setActiveModal(null);
      fetchAllData();
    }
  };

  const handleUpdateDish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDish) return;
    setMenu(prev => prev.map(m => m.id === editingDish.id ? editingDish : m));
    const dishToSave = { ...editingDish };
    setEditingDish(null);
    const res = await fetch(`/api/menu/${dishToSave.id}`, { 
      method: 'PUT', 
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify(dishToSave) 
    });
    if ((await res.json()).success) {
      showSuccess(`Dish "${dishToSave.name}" customized successfully!`);
      fetchAllData();
    }
  };

  const handleUpdateStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStaff) return;
    setStaff(prev => prev.map(s => s.id === editingStaff.id ? editingStaff : s));
    const staffToSave = { ...editingStaff };
    setEditingStaff(null);
    const res = await fetch(`/api/staff/${staffToSave.id}`, { 
      method: 'PUT', 
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify(staffToSave) 
    });
    if ((await res.json()).success) {
      showSuccess(`Staff member "${staffToSave.name}" customized successfully!`);
      fetchAllData();
    }
  };


  const openAddTableModal = () => {
    setTableForm({
      tableNumber: getNextTableNumber(tables),
      zone: '',
      seats: 4,
      status: 'Available',
    });
    setActiveModal('table');
  };

  const openEditTableModal = (table: any) => {
    setEditingTable({
      id: table.id,
      tableNumber: extractTableNumberFromName(table.name, table.tableNumber),
      zone: extractZoneFromName(table.name, table.zone),
      seats: Number(table.seats) || 4,
      status: table.status || 'Available',
    });
  };

  const handleCreateTable = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNum = tableForm.tableNumber.trim();
    if (!cleanNum) return;
    const payload = {
      tableNumber: cleanNum,
      zone: tableForm.zone.trim(),
      name: formatTableDisplayName(cleanNum, tableForm.zone),
      seats: Number(tableForm.seats) || 4,
      status: tableForm.status || 'Available',
    };
    const res = await fetch('/api/tables', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if ((await res.json()).success) {
      showSuccess(`${payload.name} added successfully!`);
      setActiveModal(null);
      fetchAllData();
    }
  };

  const handleUpdateTable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTable) return;
    const cleanNum = editingTable.tableNumber.trim();
    if (!cleanNum) return;
    const updatedName = formatTableDisplayName(cleanNum, editingTable.zone);
    const payload = {
      tableNumber: cleanNum,
      zone: editingTable.zone.trim(),
      name: updatedName,
      seats: Number(editingTable.seats) || 4,
      status: editingTable.status || 'Available',
    };
    const tableId = editingTable.id;
    setTables(prev =>
      prev.map(t => (t.id === tableId ? { ...t, ...payload } : t))
    );
    setOrders(prev =>
      prev.map(o =>
        o.tableId === tableId && o.status !== 'Completed'
          ? { ...o, tableName: updatedName }
          : o
      )
    );
    setEditingTable(null);
    const res = await fetch(`/api/tables/${tableId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if ((await res.json()).success) {
      showSuccess(`Table #${cleanNum} customized to "${updatedName}"!`);
      fetchAllData();
    }
  };

  const handleCreateCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/customers', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(customerForm) });
    if ((await res.json()).success) {
      showSuccess('Customer added successfully!');
      setActiveModal(null);
      fetchAllData();
    }
  };

  const handleCreateInventory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/inventory', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(inventoryForm) });
    if ((await res.json()).success) {
      showSuccess('Inventory stock item added successfully!');
      setActiveModal(null);
      fetchAllData();
    }
  };

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/finance', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'Expense', ...expenseForm }) });
    if ((await res.json()).success) {
      showSuccess('Expense recorded successfully!');
      setActiveModal(null);
      fetchAllData();
    }
  };

  const addToCart = (item: any) => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      setCart(cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tableId: selectedTable?.id || null,
        tableName: selectedTable?.name || 'Walk-In',
        type: orderType,
        source: 'POS',
        items: cart,
        customerName: customerName || 'Valued Guest'
      })
    });
    const data = await res.json();
    if (data.success) {
      knownOrderIdsRef.current.add(data.order.id);
      const ann = triggerNepaliCustomerOrderAnnouncement(data.order);
      showSuccess(`${ann.displayNepali} (${ann.romanizedText})`);
      setCart([]);
      setSelectedTable(null);
      fetchAllData();
      setKdsFilter('Pending');
      setActiveTab('kds');
    }
  };

  const navTabs = [
    { id: 'home', name: 'Home', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'order', name: 'POS & Orders', icon: <ShoppingCart className="w-4 h-4" /> },
    { id: 'kds', name: 'Kitchen KDS', icon: <Layers className="w-4 h-4" /> },
    { id: 'tables', name: 'Tables', icon: <QrCode className="w-4 h-4" /> },
    { id: 'menu', name: 'Menu', icon: <Utensils className="w-4 h-4" /> },
    { id: 'inventory', name: 'Inventory', icon: <Package className="w-4 h-4" /> },
    { id: 'finance', name: 'Finance', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'customers', name: 'Customers', icon: <Users className="w-4 h-4" /> },
    { id: 'staff', name: 'Staff', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'reports', name: 'Reports', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'settings', name: 'Settings', icon: <Settings className="w-4 h-4" /> },
    { id: 'support', name: 'Support', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'} flex flex-col font-['Plus_Jakarta_Sans',sans-serif] transition-colors duration-200`}>
      
      {/* Toast Notification */}
      {successMsg && (
        <div className={`fixed top-6 right-6 z-50 ${currentTheme.primaryBg} text-white px-6 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce`}>
          <CheckCircle2 className="w-5 h-5 text-amber-300" />
          <span className="font-bold text-sm">{successMsg}</span>
        </div>
      )}

      {/* Top Header Bar */}
      <header className={`sticky top-0 z-40 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} border-b px-4 sm:px-6 py-3.5 flex items-center justify-between shadow-xs transition-colors`}>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-200 shadow-xs flex items-center justify-center bg-white shrink-0">
            <img 
              src="/assets/aistudio/file_00000000d04082119d890275e8ba3027_06f1040b.png" 
              alt="ELVORA Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`font-extrabold text-base tracking-wider ${isDarkMode ? 'text-white' : 'text-slate-900'} font-['Playfair_Display',serif]`}>
                {restaurant?.name || localStorage.getItem('elvora_cafe_name') || 'ELVORA'}
              </span>
              <span className={`text-[10px] font-bold ${currentTheme.lightBg} ${currentTheme.primaryText} ${currentTheme.borderAccent} border px-2 py-0.5 rounded-full uppercase`}>
                {restaurant?.plan || 'Standard'}
              </span>
              {(restaurant?.address || localStorage.getItem('elvora_cafe_location')) && (
                <span className={`hidden md:inline-flex items-center gap-1 text-[11px] font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  <MapPin className="w-3 h-3 text-[#C8102E]" />
                  {restaurant?.address || localStorage.getItem('elvora_cafe_location')}
                </span>
              )}
              {(restaurant?.whatsapp || localStorage.getItem('elvora_cafe_whatsapp')) && (
                <span className="hidden lg:inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                  <MessageCircle className="w-3 h-3" />
                  {restaurant?.whatsapp || localStorage.getItem('elvora_cafe_whatsapp')}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {(() => {
                  const hour = new Date().getHours();
                  if (hour >= 5 && hour < 12) return 'Good Morning ☀️';
                  if (hour >= 12 && hour < 17) return 'Good Afternoon 🌤️';
                  if (hour >= 17 && hour < 21) return 'Good Evening 🌙';
                  return 'Good Night ✨';
                })()}, <strong className={isDarkMode ? 'text-slate-200' : 'text-slate-800'}>{user?.name || restaurant?.ownerName || 'Cafe Owner'}</strong>
              </p>
              <button
                onClick={() => setActiveModal('profile')}
                className={`p-1 rounded-lg transition ${isDarkMode ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-400 hover:text-slate-700'}`}
                title="Edit Name, Café, Location & WhatsApp"
                aria-label="Edit Your Name and Cafe Name"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Color Theme Switcher Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setThemePickerOpen(!themePickerOpen)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition border ${
                isDarkMode 
                  ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-200' 
                  : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'
              }`}
              title="Change Color Theme"
            >
              <span 
                className="w-3.5 h-3.5 rounded-full shadow-xs ring-2 ring-white shrink-0" 
                style={{ backgroundColor: currentTheme.dotColor }}
              />
              <Palette className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{currentTheme.name.split(' ')[0]}</span>
            </button>

            {themePickerOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setThemePickerOpen(false)} 
                />
                <div className={`absolute right-0 mt-2 w-72 rounded-2xl shadow-2xl border p-2 z-50 animate-fadeIn ${
                  isDarkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
                }`}>
                  <div className="px-3 py-2 border-b border-slate-200/50 mb-1 flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Color Themes</span>
                    <button 
                      onClick={() => { setActiveTab('settings'); setThemePickerOpen(false); }} 
                      className={`text-[10px] font-bold ${currentTheme.primaryText} hover:underline`}
                    >
                      More in Settings →
                    </button>
                  </div>
                  <div className="space-y-1">
                    {ELVORA_THEMES.map(t => (
                      <button
                        key={t.id}
                        onClick={() => handleSelectTheme(t.id)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs text-left transition ${
                          themeId === t.id 
                            ? isDarkMode ? 'bg-slate-800 font-bold text-white' : 'bg-slate-100 font-bold text-slate-900'
                            : isDarkMode ? 'hover:bg-slate-800/60 text-slate-300' : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span 
                            className="w-4 h-4 rounded-full shrink-0 shadow-xs ring-2 ring-white/50" 
                            style={{ backgroundColor: t.dotColor }} 
                          />
                          <div>
                            <p className="font-semibold text-xs leading-tight">{t.name}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{t.subtitle.split('&')[0]}</p>
                          </div>
                        </div>
                        {themeId === t.id && (
                          <CheckCircle className={`w-4 h-4 ${t.primaryText} shrink-0`} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Dark / Light Mode Switch */}
          <button 
            onClick={toggleDarkMode}
            className={`p-2 rounded-xl transition border ${
              isDarkMode 
                ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700' 
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
            }`}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button 
            onClick={() => setShowRevenue(!showRevenue)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition border ${
              isDarkMode 
                ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-200' 
                : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'
            }`}
          >
            {showRevenue ? <Eye className={`w-4 h-4 ${currentTheme.primaryText}`} /> : <EyeOff className="w-4 h-4 text-slate-400" />}
            <span className="hidden sm:inline">{showRevenue ? 'Hide Revenue' : 'Show Revenue'}</span>
          </button>

          <button
            onClick={onLogout}
            className={`p-2 rounded-xl transition border ${
              isDarkMode 
                ? 'bg-slate-800 border-slate-700 hover:bg-rose-900/40 text-slate-300 hover:text-rose-400' 
                : 'bg-slate-100 border-slate-200 hover:bg-rose-50 text-slate-700 hover:text-rose-600'
            }`}
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Simple Navigation Tab Bar */}
      <div className={`border-b px-6 py-2 overflow-x-auto flex items-center gap-2 shadow-xs transition-colors ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        {navTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeTab === tab.id
                ? `${currentTheme.primaryBg} text-white shadow-md ${currentTheme.shadowAccent}`
                : isDarkMode
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            {tab.icon}
            <span>{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 pb-32">
        
        {/* --- 1. HOME --- */}
        {activeTab === 'home' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">ELVORA Financial Overview</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-500 uppercase">Daily Average Sales</span>
                    <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold text-slate-900">
                      {showRevenue ? `Rs. ${summary?.dailyAverageSales?.toLocaleString() || '45,200'}` : '••••••••'}
                    </p>
                    <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded mt-2 inline-flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" /> +12% this week
                    </span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-500 uppercase">Today's Sales</span>
                    <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <DollarSign className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold text-slate-900">
                      {showRevenue ? `Rs. ${summary?.todaysSales?.toLocaleString() || '48,250'}` : '••••••••'}
                    </p>
                    <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded mt-2 inline-flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" /> Active POS sync
                    </span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-500 uppercase">Today's Purchases</span>
                    <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                      <Truck className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold text-slate-900">
                      {showRevenue ? `Rs. ${summary?.todaysPurchases?.toLocaleString() || '32,500'}` : '••••••••'}
                    </p>
                    <span className="text-[10px] text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded mt-2 inline-block">Verified POs</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-500 uppercase">Today's Income</span>
                    <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                      <CashIcon className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold text-slate-900">
                      {showRevenue ? `Rs. ${summary?.todaysIncome?.toLocaleString() || '51,400'}` : '••••••••'}
                    </p>
                    <span className="text-[10px] text-purple-600 font-bold bg-purple-50 px-2 py-0.5 rounded mt-2 inline-block">Net cash & digital</span>
                  </div>
                </div>

              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">ELVORA Modules</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {navTabs.filter(t => t.id !== 'home').map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-[#C8102E] text-left transition group shadow-xs flex flex-col justify-between"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center mb-3 group-hover:scale-110 transition text-[#C8102E]">
                      {tab.icon}
                    </div>
                    <span className="font-bold text-slate-900 text-xs">{tab.name}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* --- 2. POS & ORDERS --- */}
        {activeTab === 'order' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-slate-900 font-['Playfair_Display',serif]">ELVORA POS & Ordering</h2>
              <button 
                onClick={() => setActiveModal('dish')} 
                className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md ${currentTheme.shadowAccent} transition`}
              >
                + Add Photo Dish
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {menu.map(item => (
                    <div key={item.id} onClick={() => addToCart(item)} className="bg-white rounded-2xl border border-slate-200 hover:border-slate-400 cursor-pointer transition shadow-xs overflow-hidden flex flex-col justify-between group">
                      <div className="h-32 w-full overflow-hidden bg-slate-100 relative">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        <span className={`absolute top-2 left-2 ${currentTheme.badgeBg} ${currentTheme.badgeText} text-[9px] font-bold px-2 py-0.5 rounded uppercase shadow-xs`}>
                          {item.category}
                        </span>
                      </div>
                      <div className="p-3">
                        <h4 className="font-bold text-slate-900 text-xs">{item.name}</h4>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs font-extrabold text-slate-900">Rs. {item.price}</span>
                          <div className={`w-6 h-6 rounded ${currentTheme.lightBg} ${currentTheme.primaryText} flex items-center justify-center group-hover:${currentTheme.primaryBg} group-hover:text-white transition`}>
                            <Plus className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-base pb-3 border-b border-slate-100">Current Cart</h3>
                  <div className="py-3 space-y-3">
                    <select
                      value={selectedTable ? selectedTable.id : ''}
                      onChange={(e) => setSelectedTable(tables.find(t => t.id === e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800"
                    >
                      <option value="">Select Table...</option>
                      {sortTablesByNumber(tables).map(t => (
                        <option key={t.id} value={t.id}>{t.name} ({t.status})</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2 max-h-52 overflow-y-auto">
                    {cart.length === 0 ? (
                      <p className="text-center py-10 text-slate-400 text-xs">Cart is empty.</p>
                    ) : (
                      cart.map(c => (
                        <div key={c.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                          <div>
                            <p className="font-bold text-slate-900">{c.name}</p>
                            <p className={`${currentTheme.primaryText} font-semibold`}>Rs. {c.price} x {c.quantity}</p>
                          </div>
                          <span className="font-extrabold text-slate-900">Rs. {c.price * c.quantity}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
                  <div className="flex justify-between font-extrabold text-slate-900 text-sm">
                    <span>Total Payable</span>
                    <span className={`${currentTheme.primaryText}`}>Rs. {cart.reduce((a, c) => a + c.price * c.quantity, 0).toFixed(2)}</span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    disabled={cart.length === 0}
                    className={`w-full mt-3 ${currentTheme.primaryBg} ${currentTheme.primaryHover} disabled:opacity-50 text-white py-3.5 rounded-xl font-bold text-sm shadow-md ${currentTheme.shadowAccent} transition`}
                  >
                    Place Order & Send to KDS
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- 3. KDS (Kitchen Display System - Pending & Active Workflow + Nepali Voice) --- */}
        {activeTab === 'kds' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-extrabold font-['Playfair_Display',serif]">Kitchen Display System (KDS)</h2>
                <p className="text-xs text-slate-500">Showing pending kitchen tickets first. Marking an order Ready/Completed triggers Nepali table-number sound.</p>
              </div>
              <div className="flex items-center flex-wrap gap-2">
                <button
                  onClick={toggleKdsSound}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
                    kdsSoundEnabled
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                      : isDarkMode
                        ? 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
                        : 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'
                  }`}
                  title={kdsSoundEnabled ? 'Mute Real Nepali Voice & Bell' : 'Enable Real Nepali Voice & Bell'}
                >
                  {kdsSoundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span>{kdsSoundEnabled ? 'नेपाली Voice: ON' : 'नेपाली Voice: OFF'}</span>
                </button>
                <select
                  aria-label="Nepali Voice Profile"
                  value={nepaliVoice}
                  onChange={(e) => handleSelectNepaliVoice(e.target.value as NepaliVoiceName)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition ${
                    isDarkMode
                      ? 'bg-slate-800 border-slate-700 text-slate-200'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                  title="Select Real Nepali AI Voice Profile"
                >
                  {NEPALI_VOICE_PRESETS.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => {
                    const sampleOrder = orders.find(o => o.status === 'Ready') || orders[0];
                    const sampleTable = sampleOrder?.tableName || 'Table 1 (Indoor VIP)';
                    const ann = triggerNepaliOrderAnnouncement(sampleOrder?.id || 'demo', sampleTable, 'Ready', true);
                    showSuccess(`${ann.displayNepali} (${ann.romanizedText})`);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
                    isDarkMode
                      ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Bell className={`w-3.5 h-3.5 ${currentTheme.primaryText}`} />
                  <span>Test Voice</span>
                </button>
                {orders.length > 0 && (
                  <button
                    onClick={() => handleDeleteAll('orders', 'kitchen orders')}
                    className="bg-slate-200 hover:bg-rose-100 hover:text-rose-600 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear Orders</span>
                  </button>
                )}
                <button
                  onClick={() => setActiveTab('order')}
                  className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md ${currentTheme.shadowAccent} transition flex items-center gap-1.5`}
                >
                  <Plus className="w-4 h-4" />
                  <span>New POS Order</span>
                </button>
              </div>
            </div>

            {/* Live Nepali Table-Number Order Ready / Preparing / New Order Announcement Banner */}
            {readyAnnouncement && (
              <div className={`${
                readyAnnouncement.status === 'NewOrder'
                  ? 'bg-amber-600 border-amber-500'
                  : readyAnnouncement.status === 'Preparing'
                    ? 'bg-blue-600 border-blue-500'
                    : 'bg-emerald-600 border-emerald-500'
              } text-white rounded-3xl p-4 sm:p-5 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 border`}>
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                    <Volume2 className="w-6 h-6 text-amber-200" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-white/90">
                      {readyAnnouncement.status === 'NewOrder'
                        ? 'New Customer Order'
                        : readyAnnouncement.status === 'Preparing'
                          ? 'Kitchen Preparing'
                          : `Order ${readyAnnouncement.status}`} • {readyAnnouncement.tableName} • Nepali AI Voice ({nepaliVoice})
                    </p>
                    <h3 className="text-lg sm:text-xl font-extrabold leading-snug">
                      {readyAnnouncement.displayNepali}
                    </h3>
                    <p className="text-xs text-white/90 font-medium">
                      {readyAnnouncement.romanizedText}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => {
                      if (readyAnnouncement.status === 'NewOrder') {
                        triggerNepaliCustomerOrderAnnouncement(
                          {
                            id: readyAnnouncement.id,
                            tableName: readyAnnouncement.tableName,
                            items: readyAnnouncement.items,
                          },
                          true
                        );
                      } else if (readyAnnouncement.status === 'Preparing') {
                        triggerNepaliOrderPreparingAnnouncement(
                          readyAnnouncement.id,
                          readyAnnouncement.tableName,
                          true
                        );
                      } else {
                        triggerNepaliOrderAnnouncement(
                          readyAnnouncement.id,
                          readyAnnouncement.tableName,
                          readyAnnouncement.status,
                          true
                        );
                      }
                    }}
                    className={`bg-white ${
                      readyAnnouncement.status === 'NewOrder'
                        ? 'text-amber-700 hover:bg-amber-50'
                        : readyAnnouncement.status === 'Preparing'
                          ? 'text-blue-700 hover:bg-blue-50'
                          : 'text-emerald-700 hover:bg-emerald-50'
                    } px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Replay Sound</span>
                  </button>
                  <button
                    onClick={() => setReadyAnnouncement(null)}
                    className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition"
                    aria-label="Dismiss announcement"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Table-Wise Ready Orders Quick Strip */}
            {orders.some(o => o.status === 'Ready') && (
              <div className={`rounded-2xl border p-3.5 flex flex-wrap items-center justify-between gap-3 ${
                isDarkMode ? 'bg-emerald-950/30 border-emerald-800/60' : 'bg-emerald-50/80 border-emerald-200'
              }`}>
                <div className="flex items-center flex-wrap gap-2">
                  <span className="text-xs font-extrabold text-emerald-700 flex items-center gap-1.5 mr-1">
                    <Bell className="w-3.5 h-3.5" />
                    Ready Tables:
                  </span>
                  {orders
                    .filter(o => o.status === 'Ready')
                    .map(readyOrd => {
                      const info = buildNepaliOrderAnnouncement(readyOrd.tableName, 'Ready');
                      return (
                        <button
                          key={readyOrd.id}
                          onClick={() => triggerNepaliOrderAnnouncement(readyOrd.id, readyOrd.tableName, 'Ready', true)}
                          className="bg-white hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs transition"
                          title={`Announce: ${info.displayNepali}`}
                        >
                          <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{readyOrd.tableName}</span>
                          <span className="text-[10px] text-emerald-600 font-semibold">• अर्डर कम्प्लिट</span>
                        </button>
                      );
                    })}
                </div>
                {kdsFilter !== 'Ready' && (
                  <button
                    onClick={() => setKdsFilter('Ready')}
                    className="text-xs font-bold text-emerald-700 hover:underline"
                  >
                    View Ready Tab →
                  </button>
                )}
              </div>
            )}

            {/* KDS Status Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(['Pending', 'Preparing', 'Ready', 'Completed', 'All'] as const).map(statusTab => {
                const count = statusTab === 'All' ? orders.length : orders.filter(o => o.status === statusTab).length;
                const isActive = kdsFilter === statusTab;
                return (
                  <button
                    key={statusTab}
                    onClick={() => setKdsFilter(statusTab)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-2 border ${
                      isActive
                        ? `${currentTheme.primaryBg} text-white border-transparent shadow-sm ${currentTheme.shadowAccent}`
                        : isDarkMode
                          ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{statusTab === 'All' ? 'All Orders' : statusTab}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isActive ? 'bg-white/20 text-white' : isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {(() => {
              const filteredOrders = kdsFilter === 'All' ? orders : orders.filter(o => o.status === kdsFilter);
              if (filteredOrders.length === 0) {
                return (
                  <div className={`rounded-3xl border border-dashed p-12 text-center space-y-4 ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-300'}`}>
                    <div className={`w-16 h-16 rounded-2xl ${currentTheme.lightBg} ${currentTheme.primaryText} flex items-center justify-center mx-auto`}>
                      <Clock className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-lg">No {kdsFilter === 'All' ? '' : kdsFilter} Kitchen Orders</h3>
                      <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                        {kdsFilter === 'Pending'
                          ? 'All pending kitchen orders have been handled! Place a new order in POS or switch tabs to view Preparing, Ready, or Completed orders.'
                          : `There are currently no orders in "${kdsFilter}" status.`}
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      {kdsFilter !== 'All' && orders.length > 0 && (
                        <button
                          onClick={() => setKdsFilter('All')}
                          className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-5 py-2.5 rounded-xl font-bold text-xs transition"
                        >
                          View All ({orders.length})
                        </button>
                      )}
                      <button
                        onClick={() => setActiveTab('order')}
                        className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md ${currentTheme.shadowAccent} transition`}
                      >
                        Go to POS & Orders
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredOrders.map(ord => {
                    const nepaliInfo = buildNepaliOrderAnnouncement(
                      ord.tableName,
                      ord.status === 'Completed' ? 'Completed' : 'Ready'
                    );
                    const nepaliTaskInfo = buildNepaliCustomerOrderAnnouncement({
                      tableName: ord.tableName,
                      customerName: ord.customerName,
                      items: ord.items,
                      type: ord.type,
                    });
                    const badgeStyle =
                      ord.status === 'Pending'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : ord.status === 'Preparing'
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : ord.status === 'Ready'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-100 text-slate-600 border-slate-200';

                    return (
                      <div key={ord.id} className={`border rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-4 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                        <div>
                          <div className="flex items-start justify-between pb-3 border-b border-slate-200/60 gap-2">
                            <div>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <h4 className="font-extrabold text-base">{ord.tableName}</h4>
                                {ord.source === 'QR-Menu' && (
                                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                                    QR Order
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500">{ord.type} • {ord.customerName} • #{ord.id}</p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${badgeStyle}`}>
                                {ord.status}
                              </span>
                              <button
                                onClick={() => handleDelete('orders', ord.id, `Order ${ord.id}`)}
                                className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition"
                                title="Delete Order"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Customer Order Items Nepali Task Voice Bar */}
                          <div className={`mt-3 px-3 py-2 rounded-xl border flex items-center justify-between gap-2 ${
                            isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-amber-50/70 border-amber-200 text-amber-900'
                          }`}>
                            <span className="text-[11px] font-bold leading-snug line-clamp-2" title={nepaliTaskInfo.romanizedText}>
                              {nepaliTaskInfo.displayNepali}
                            </span>
                            <button
                              onClick={() => triggerNepaliCustomerOrderAnnouncement(ord, true)}
                              className="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-bold shrink-0 flex items-center gap-1 transition"
                              title="Hear ordered food items in Nepali"
                              aria-label={`Speak ordered items for ${ord.tableName} in Nepali`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>अर्डर सुन्नुहोस्</span>
                            </button>
                          </div>

                          {(ord.status === 'Ready' || ord.status === 'Completed') && (
                            <div className="mt-2 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between gap-2">
                              <span className="text-[11px] font-bold leading-tight">{nepaliInfo.displayNepali}</span>
                              <button
                                onClick={() =>
                                  triggerNepaliOrderAnnouncement(
                                    ord.id,
                                    ord.tableName,
                                    ord.status === 'Completed' ? 'Completed' : 'Ready',
                                    true
                                  )
                                }
                                className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white shrink-0 transition"
                                title="Announce Ready in Nepali"
                                aria-label={`Announce ${ord.tableName} ready in Nepali`}
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                          <div className="py-4 space-y-2 text-xs">
                            {ord.items?.map((i: any, idx: number) => (
                              <div key={idx} className="flex items-center justify-between font-medium">
                                <span>{i.quantity}x {i.name}</span>
                                <span className="text-slate-400">Rs. {(i.price || 0) * (i.quantity || 1)}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-slate-200/60">
                          {ord.status === 'Pending' && (
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                onClick={() => handleOrderStatusUpdate(ord.id, 'Preparing')}
                                className="bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl text-xs font-bold transition"
                              >
                                Start Preparing
                              </button>
                              <button
                                onClick={() => handleOrderStatusUpdate(ord.id, 'Ready')}
                                className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1`}
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>Mark Ready</span>
                              </button>
                            </div>
                          )}
                          {ord.status === 'Preparing' && (
                            <button
                              onClick={() => handleOrderStatusUpdate(ord.id, 'Ready')}
                              className={`w-full ${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Mark Ready & Announce (नेपाली)</span>
                            </button>
                          )}
                          {ord.status === 'Ready' && (
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                onClick={() => triggerNepaliOrderAnnouncement(ord.id, ord.tableName, 'Ready', true)}
                                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>Announce</span>
                              </button>
                              <button
                                onClick={() => handleOrderStatusUpdate(ord.id, 'Completed')}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold transition"
                              >
                                Mark Completed
                              </button>
                            </div>
                          )}
                          {ord.status === 'Completed' && (
                            <button
                              onClick={() => handleOrderStatusUpdate(ord.id, 'Pending')}
                              className="w-full bg-slate-200 hover:bg-slate-300 text-slate-800 py-2.5 rounded-xl text-xs font-bold transition"
                            >
                              Reopen to Pending
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}

        {/* --- 4. TABLES & REAL QR MENU CODES --- */}
        {activeTab === 'tables' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-extrabold font-['Playfair_Display',serif]">Table Management & Real Menu QR</h2>
                <p className="text-xs text-slate-500">Customize table numbers, seating, and scannable QR codes so guests can order directly to KDS or via WhatsApp.</p>
              </div>
              <div className="flex items-center flex-wrap gap-2">
                <button
                  onClick={() => openQrModal(null, 'Digital Menu (All Tables)')}
                  className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5 transition"
                >
                  <QrCode className="w-4 h-4" />
                  <span>Master Menu QR</span>
                </button>
                <button 
                  onClick={openAddTableModal} 
                  className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md ${currentTheme.shadowAccent} transition`}
                >
                  + Add Table
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sortTablesByNumber(tables).map(t => {
                const tNum = extractTableNumberFromName(t.name, t.tableNumber);
                const tZone = extractZoneFromName(t.name, t.zone);
                return (
                  <div key={t.id} className="bg-white border border-slate-200 p-6 rounded-3xl space-y-3 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className={`w-9 h-9 rounded-xl ${currentTheme.lightBg} ${currentTheme.primaryText} font-extrabold text-sm flex items-center justify-center shrink-0`}>
                            #{tNum || '?'}
                          </span>
                          <div className="min-w-0">
                            <h4 className="font-bold text-slate-900 text-sm leading-tight truncate">{t.name}</h4>
                            {tZone && <p className="text-[11px] text-slate-400 truncate">{tZone}</p>}
                          </div>
                        </div>
                        <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold shrink-0 ${t.status === 'Available' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>{t.status}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-3">Table No: <strong className="text-slate-700">{tNum || 'Custom'}</strong> • {t.seats} Guests</p>
                    </div>
                    <div className="flex items-center justify-between gap-1.5 pt-3 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setSelectedTable(t);
                          setOrderType('Dine-In');
                          setActiveTab('order');
                        }}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-2.5 py-1.5 rounded-lg text-xs font-bold transition"
                      >
                        Order
                      </button>
                      <button
                        onClick={() => openQrModal(t.id, t.name)}
                        className={`${currentTheme.badgeBg} ${currentTheme.badgeText} px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition`}
                        title={`Generate real QR code for ${t.name}`}
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        <span>QR</span>
                      </button>
                      <button
                        onClick={() => openEditTableModal(t)}
                        className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
                        title={`Customize Table ${tNum || t.name}`}
                        aria-label={`Customize ${t.name}`}
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete('tables', t.id, t.name)}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                        title={`Delete ${t.name}`}
                        aria-label={`Delete ${t.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* --- 5. MENU & GALLERY PHOTO CUSTOMIZATION --- */}
        {activeTab === 'menu' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-extrabold font-['Playfair_Display',serif]">Menu & Gallery Photo Customization</h2>
                <p className="text-xs text-slate-500">Pick from our food photo gallery, upload from your device, edit, or share your live QR digital menu.</p>
              </div>
              <div className="flex items-center flex-wrap gap-3">
                <button
                  onClick={() => openQrModal(null, 'Digital Menu (All Tables)')}
                  className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5 transition"
                >
                  <QrCode className="w-4 h-4" />
                  <span>Real Menu QR</span>
                </button>
                {menu.length > 0 && (
                  <button 
                    onClick={() => handleDeleteAll('menu', 'menu items')} 
                    className="bg-slate-200 hover:bg-rose-100 hover:text-rose-600 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All Menu</span>
                  </button>
                )}
                <button 
                  onClick={() => setActiveModal('dish')} 
                  className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md ${currentTheme.shadowAccent} flex items-center gap-1.5 transition`}
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Dish with Photo</span>
                </button>
              </div>
            </div>

            {menu.length === 0 ? (
              <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 text-center space-y-4">
                <div className={`w-16 h-16 rounded-2xl ${currentTheme.lightBg} ${currentTheme.primaryText} flex items-center justify-center mx-auto`}>
                  <Utensils className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">Your Menu is Empty</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">You have deleted all menu items. Now you can build your clean custom menu with photos chosen from the gallery or uploaded from your phone/computer.</p>
                </div>
                <button 
                  onClick={() => setActiveModal('dish')} 
                  className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-6 py-3 rounded-xl font-bold text-xs shadow-md ${currentTheme.shadowAccent} inline-flex items-center gap-2 transition`}
                >
                  <ImagePlus className="w-4 h-4" />
                  <span>Add First Dish with Photo</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {menu.map(m => (
                  <div key={m.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between group hover:shadow-md transition">
                    <div>
                      <div className="h-52 w-full overflow-hidden bg-slate-100 relative">
                        <img src={m.image} alt={m.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-[#C8102E] text-[10px] font-extrabold px-3 py-1 rounded-lg uppercase shadow-xs">
                          {m.category}
                        </span>
                      </div>
                      <div className="p-6 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-bold text-slate-900 text-base leading-tight">{m.name}</h4>
                            <span className="text-[11px] font-semibold text-slate-400">{m.category}</span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button 
                              onClick={() => setEditingDish(m)} 
                              className="text-slate-600 hover:text-[#C8102E] hover:bg-red-50 p-2 rounded-xl transition border border-slate-200" 
                              title="Customize Dish & Photo"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDelete('menu', m.id, m.name)} 
                              className="text-rose-500 hover:bg-rose-50 p-2 rounded-xl transition border border-slate-200" 
                              title="Delete Dish"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{m.description}</p>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                          <span className="text-base font-extrabold text-slate-900">Rs. {m.price}</span>
                          <span className="text-xs text-slate-400 font-medium">Prep: {m.prepTime || '15 mins'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --- 6. INVENTORY --- */}
        {activeTab === 'inventory' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-slate-900 font-['Playfair_Display',serif]">Inventory & Stock Control</h2>
              <button 
                onClick={() => setActiveModal('inventory')} 
                className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md ${currentTheme.shadowAccent} transition`}
              >
                + Add Stock Item
              </button>
            </div>
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-4">Item Name</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Stock Level</th>
                    <th className="p-4">Min Alert</th>
                    <th className="p-4">Supplier</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {inventory.map(inv => (
                    <tr key={inv.id} className="hover:bg-slate-50">
                      <td className="p-4 font-bold text-slate-900">{inv.name}</td>
                      <td className="p-4">{inv.category}</td>
                      <td className="p-4 font-semibold">{inv.stock} {inv.unit}</td>
                      <td className="p-4">{inv.minStock} {inv.unit}</td>
                      <td className="p-4 text-slate-500">{inv.supplier}</td>
                      <td className="p-4 text-right">
                        <button onClick={() => handleDelete('inventory', inv.id, inv.name)} className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg transition">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- 7. FINANCE --- */}
        {activeTab === 'finance' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-slate-900 font-['Playfair_Display',serif]">Finance & Transactions</h2>
              <button 
                onClick={() => setActiveModal('expense')} 
                className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md ${currentTheme.shadowAccent} transition`}
              >
                + Record Expense
              </button>
            </div>
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-4">Date</th>
                    <th className="p-4">Type</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Method</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {finance.map(fin => (
                    <tr key={fin.id} className="hover:bg-slate-50">
                      <td className="p-4">{fin.date}</td>
                      <td className="p-4"><span className={`px-2.5 py-1 rounded text-xs font-bold ${fin.type === 'Income' ? 'bg-emerald-50 text-emerald-600' : `${currentTheme.badgeBg} ${currentTheme.primaryText}`}`}>{fin.type}</span></td>
                      <td className="p-4 font-medium text-slate-900">{fin.category}</td>
                      <td className="p-4 font-extrabold">Rs. {fin.amount?.toLocaleString()}</td>
                      <td className="p-4 text-slate-500">{fin.method}</td>
                      <td className="p-4 text-right">
                        <button onClick={() => handleDelete('finance', fin.id, fin.category)} className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg transition">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- 8. CUSTOMERS --- */}
        {activeTab === 'customers' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-slate-900 font-['Playfair_Display',serif]">Customer Management</h2>
              <button 
                onClick={() => setActiveModal('customer')} 
                className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md ${currentTheme.shadowAccent} transition`}
              >
                + Add Customer
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {customers.map(c => (
                <div key={c.id} className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-slate-900 text-base">{c.name}</h4>
                      <button onClick={() => handleDelete('customers', c.id, c.name)} className="text-rose-500 hover:bg-rose-50 p-1.5 rounded-lg transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{c.phone} • {c.email}</p>
                  </div>
                  <p className={`text-xs font-bold ${currentTheme.primaryText} pt-3 border-t border-slate-100`}>Total Spending: Rs. {c.totalSpent?.toLocaleString()} ({c.visits} visits)</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- 9. STAFF & GALLERY PHOTO CUSTOMIZATION --- */}
        {activeTab === 'staff' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 font-['Playfair_Display',serif]">Staff Management & Gallery Photos</h2>
                <p className="text-xs text-slate-500">Pick from our staff photo gallery, upload employee photos from device, edit, or delete staff members.</p>
              </div>
              <div className="flex items-center gap-3">
                {staff.length > 0 && (
                  <button 
                    onClick={() => handleDeleteAll('staff', 'staff members')} 
                    className="bg-slate-200 hover:bg-rose-100 hover:text-rose-600 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All Staff</span>
                  </button>
                )}
                <button 
                  onClick={() => setActiveModal('staff')} 
                  className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md ${currentTheme.shadowAccent} flex items-center gap-1.5 transition`}
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Staff with Photo</span>
                </button>
              </div>
            </div>

            {staff.length === 0 ? (
              <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 text-center space-y-4">
                <div className={`w-16 h-16 rounded-2xl ${currentTheme.lightBg} ${currentTheme.primaryText} flex items-center justify-center mx-auto`}>
                  <UserCheck className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">No Staff Profiles</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">You have cleared all staff profiles. Add your chefs, cashiers, and managers with custom portraits from the gallery or device upload.</p>
                </div>
                <button 
                  onClick={() => setActiveModal('staff')} 
                  className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-6 py-3 rounded-xl font-bold text-xs shadow-md ${currentTheme.shadowAccent} inline-flex items-center gap-2 transition`}
                >
                  <ImagePlus className="w-4 h-4" />
                  <span>Add First Staff with Photo</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {staff.map(st => (
                  <div key={st.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between p-6 space-y-4 hover:shadow-md transition">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0 shadow-xs">
                          <img src={st.image} alt={st.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-base">{st.name}</h4>
                          <span className="text-[10px] font-extrabold bg-red-50 text-[#C8102E] px-2.5 py-0.5 rounded-full uppercase border border-red-100 inline-block mt-1">
                            {st.role}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button 
                          onClick={() => setEditingStaff(st)} 
                          className="text-slate-600 hover:text-[#C8102E] hover:bg-red-50 p-2 rounded-xl transition border border-slate-200" 
                          title="Customize Staff & Photo"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete('staff', st.id, st.name)} 
                          className="text-rose-500 hover:bg-rose-50 p-2 rounded-xl transition border border-slate-200" 
                          title="Delete Staff"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1 text-xs text-slate-500 pt-3 border-t border-slate-100">
                      <p>Phone: <strong className="text-slate-800">{st.phone}</strong></p>
                      <p>Email: <strong className="text-slate-800">{st.email}</strong></p>
                      <p>Salary: <strong className="text-emerald-600">Rs. {st.salary?.toLocaleString()} / mo</strong></p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --- 10. REPORTS --- */}
        {activeTab === 'reports' && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-2xl font-extrabold text-slate-900 font-['Playfair_Display',serif]">Reports & Analytics</h2>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4 shadow-xs">
              <h4 className="font-bold text-slate-900 text-base">Monthly Sales & Tax Report</h4>
              <p className="text-sm text-slate-600">Total revenue: Rs. 1,450,000 | IRD VAT (13%): Rs. 188,500</p>
              <button onClick={() => showSuccess('Report exported')} className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md ${currentTheme.shadowAccent} transition`}>Export PDF</button>
            </div>
          </div>
        )}

        {/* --- 11. SETTINGS & BRAND COLOR CUSTOMIZER --- */}
        {activeTab === 'settings' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Color Themes & Brand Appearance Customizer */}
            <div className={`p-6 sm:p-8 rounded-3xl border shadow-xs space-y-6 ${
              isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/60">
                <div className="flex items-center gap-3.5">
                  <div className={`w-12 h-12 rounded-2xl ${currentTheme.lightBg} ${currentTheme.primaryText} flex items-center justify-center shrink-0 shadow-xs`}>
                    <Palette className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold font-['Playfair_Display',serif]">Brand Appearance & Color Themes</h2>
                    <p className="text-xs text-slate-500">Choose the best color palette for ELVORA that matches your restaurant brand atmosphere.</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleDarkMode}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition border ${
                      isDarkMode 
                        ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-750' 
                        : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    <span>{isDarkMode ? 'Midnight Dark' : 'Clean Light'}</span>
                  </button>
                </div>
              </div>

              {/* Theme Selection Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {ELVORA_THEMES.map(theme => {
                  const isSelected = themeId === theme.id;
                  return (
                    <div
                      key={theme.id}
                      onClick={() => handleSelectTheme(theme.id)}
                      className={`cursor-pointer rounded-2xl p-5 border-2 transition-all relative overflow-hidden flex flex-col justify-between ${
                        isSelected 
                          ? `${theme.borderAccent} ring-2 ${theme.ringAccent} ${isDarkMode ? 'bg-slate-800 shadow-lg' : 'bg-white shadow-lg'}`
                          : isDarkMode 
                            ? 'border-slate-800 bg-slate-850/40 hover:border-slate-700' 
                            : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                      }`}
                    >
                      <div>
                        {/* Top Color Bar & Swatch */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <span 
                              className="w-8 h-8 rounded-full shadow-md ring-2 ring-white shrink-0" 
                              style={{ backgroundColor: theme.dotColor }} 
                            />
                            <div>
                              <h3 className={`font-extrabold text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{theme.name}</h3>
                              <span className="text-[10px] text-slate-400 font-mono uppercase">{theme.primaryHex}</span>
                            </div>
                          </div>
                          {isSelected && (
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${theme.badgeBg} ${theme.badgeText} flex items-center gap-1`}>
                              <CheckCircle className="w-3.5 h-3.5" /> Active
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-slate-500 mb-4 leading-relaxed">{theme.subtitle}</p>

                        {/* Visual Palette Preview Strip */}
                        <div className="flex items-center gap-1.5 h-3.5 w-full rounded-lg overflow-hidden border border-slate-200/60 mb-5">
                          <div className="flex-1 h-full" style={{ backgroundColor: theme.dotColor }} />
                          <div className={`w-1/3 h-full ${theme.lightBg}`} />
                          <div className="w-1/4 h-full bg-slate-900" />
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectTheme(theme.id);
                        }}
                        className={`w-full py-2.5 rounded-xl font-bold text-xs transition flex items-center justify-center gap-1.5 ${
                          isSelected
                            ? `${theme.primaryBg} text-white shadow-sm`
                            : isDarkMode
                              ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {isSelected ? <Check className="w-4 h-4" /> : null}
                        <span>{isSelected ? 'Active Brand Theme' : 'Apply Theme'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Live Interactive Preview Box */}
              <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'} space-y-4`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className={`w-4 h-4 ${currentTheme.primaryText}`} />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Live Component Preview: {currentTheme.name}</h4>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">Real-time styling engine</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                  <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-2`}>
                    <span className="text-[10px] font-bold uppercase text-slate-400">Buttons & Action CTAs</span>
                    <button className={`w-full py-2.5 rounded-xl text-xs font-bold text-white ${currentTheme.primaryBg} ${currentTheme.shadowAccent} shadow-sm`}>
                      Order Momo (Rs. 240)
                    </button>
                  </div>

                  <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-2`}>
                    <span className="text-[10px] font-bold uppercase text-slate-400">Badges & Revenue Colors</span>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-xs font-bold px-3 py-1 rounded-lg ${currentTheme.badgeBg} ${currentTheme.badgeText} border ${currentTheme.borderAccent}`}>
                        Signature Dish
                      </span>
                      <span className={`text-xs font-extrabold ${currentTheme.primaryText}`}>
                        Rs. 48,250 NPR
                      </span>
                    </div>
                  </div>

                  <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-2`}>
                    <span className="text-[10px] font-bold uppercase text-slate-400">Active Navigation Tab</span>
                    <div className={`p-2.5 rounded-xl text-xs font-bold text-white ${currentTheme.primaryBg} flex items-center justify-between`}>
                      <span>Selected Menu Section</span>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Owner Profile & Café Information Settings */}
            <form
              onSubmit={handleSaveProfileAndCafe}
              className={`p-6 sm:p-8 rounded-3xl border shadow-xs space-y-6 max-w-2xl ${
                isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <div>
                <h2 className="text-xl font-extrabold font-['Playfair_Display',serif]">Your Profile, Café Location & WhatsApp</h2>
                <p className="text-xs text-slate-500 mt-1">Customize your display name, café name, location, and WhatsApp order number shown on your real QR menu.</p>
              </div>
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold uppercase text-slate-500 mb-1">Your Name *</label>
                    <input 
                      type="text"
                      required
                      value={profileForm.name}
                      onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                      placeholder="Enter your name"
                      className={`w-full border rounded-xl px-4 py-3 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`} 
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-slate-500 mb-1">Café / Restaurant Name *</label>
                    <input 
                      type="text"
                      required
                      value={profileForm.cafeName}
                      onChange={e => setProfileForm({ ...profileForm, cafeName: e.target.value })}
                      placeholder="Enter your café name"
                      className={`w-full border rounded-xl px-4 py-3 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`} 
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold uppercase text-slate-500 mb-1">Café Location / Address *</label>
                    <input 
                      type="text"
                      required
                      value={profileForm.address}
                      onChange={e => setProfileForm({ ...profileForm, address: e.target.value })}
                      placeholder="e.g. Lakeside Rd, Pokhara / Durbar Marg, Kathmandu"
                      className={`w-full border rounded-xl px-4 py-3 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`} 
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-slate-500 mb-1">WhatsApp Number *</label>
                    <input 
                      type="text"
                      value={profileForm.whatsapp}
                      onChange={e => setProfileForm({ ...profileForm, whatsapp: e.target.value })}
                      placeholder="+977-9801122334"
                      className={`w-full border rounded-xl px-4 py-3 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`} 
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold uppercase text-slate-500 mb-1">Phone Number</label>
                    <input 
                      type="text"
                      value={profileForm.phone}
                      onChange={e => setProfileForm({ ...profileForm, phone: e.target.value })}
                      placeholder="+977-1-4221199"
                      className={`w-full border rounded-xl px-4 py-3 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`} 
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-slate-500 mb-1">Google Maps Link (Optional)</label>
                    <input 
                      type="url"
                      value={profileForm.mapsUrl}
                      onChange={e => setProfileForm({ ...profileForm, mapsUrl: e.target.value })}
                      placeholder="https://maps.google.com/..."
                      className={`w-full border rounded-xl px-4 py-3 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`} 
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Currency</label>
                  <input 
                    type="text" 
                    disabled 
                    value="NPR (Rs.)" 
                    className={`w-full border rounded-xl px-4 py-3 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'}`} 
                  />
                </div>
                <button 
                  type="submit"
                  className={`${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white px-6 py-3 rounded-xl font-bold shadow-md ${currentTheme.shadowAccent} transition`}
                >
                  Save Café, Location & WhatsApp
                </button>
              </div>
            </form>
          </div>
        )}

        {/* --- 12. SUPPORT --- */}
        {activeTab === 'support' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4 max-w-xl shadow-xs">
              <h2 className="text-2xl font-extrabold text-slate-900 font-['Playfair_Display',serif]">Support & Information</h2>
              <p className="text-sm text-slate-600">ELVORA Support Hotline: +977-1-4221199</p>
            </div>
          </div>
        )}

      </main>

      {/* --- GALLERY PHOTO PICKER MODALS --- */}
      {/* 1. Add Dish with Gallery Photo Picker & Device Upload */}
      {activeModal === 'dish' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-['Playfair_Display',serif]">Add Dish with Gallery Photo</h3>
                <p className="text-xs text-slate-500">Pick from our categorized food gallery or upload from your device.</p>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition"><X className="w-4 h-4" /></button>
            </div>

            <form onSubmit={handleCreateDish} className="space-y-5 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Dish Name *</label>
                <input 
                  type="text" 
                  required 
                  value={dishForm.name} 
                  onChange={e => setDishForm({...dishForm, name: e.target.value})} 
                  placeholder="e.g. Signature Himalayan Momo" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Category</label>
                  <select 
                    value={dishForm.category} 
                    onChange={e => setDishForm({...dishForm, category: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-slate-900 focus:outline-[#C8102E]"
                  >
                    {foodCategories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Price (NPR) *</label>
                  <input 
                    type="number" 
                    required 
                    value={dishForm.price} 
                    onChange={e => setDishForm({...dishForm, price: Number(e.target.value)})} 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Cost (NPR)</label>
                  <input 
                    type="number" 
                    value={dishForm.cost} 
                    onChange={e => setDishForm({...dishForm, cost: Number(e.target.value)})} 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                  />
                </div>
              </div>

              {/* Photo Selection Section */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="font-bold uppercase text-slate-600 flex items-center gap-2">
                    <Camera className="w-4 h-4 text-[#C8102E]" />
                    <span>Select Dish Photo</span>
                  </label>
                  <label className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-red-50 hover:bg-red-100 text-[#C8102E] rounded-xl cursor-pointer text-xs font-bold border border-red-200 transition shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload from Device Gallery</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={e => handleImageFileUpload(e, 'dish')} 
                    />
                  </label>
                </div>

                {/* Selected Photo Preview */}
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-200 border border-slate-300 shrink-0">
                    <img src={dishForm.image} alt="Selected" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Active Photo</span>
                    <p className="text-xs text-slate-600 truncate mt-1">Ready for dish profile</p>
                  </div>
                </div>

                {/* Gallery Category Filter Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1">
                  {foodCategories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFoodGalleryCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                        foodGalleryCategory === cat 
                          ? 'bg-[#C8102E] text-white shadow-xs' 
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Preset Photo Grid */}
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-48 overflow-y-auto p-1 border border-slate-100 rounded-2xl">
                  {foodGalleryPresets
                    .filter(item => foodGalleryCategory === 'All' || item.category === foodGalleryCategory)
                    .map((preset, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setDishForm({...dishForm, image: preset.url})}
                        className={`h-20 rounded-xl overflow-hidden cursor-pointer border-2 transition relative group ${
                          dishForm.image === preset.url 
                            ? 'border-[#C8102E] ring-2 ring-[#C8102E]/30 scale-102' 
                            : 'border-slate-200 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <img src={preset.url} alt={preset.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
                        <span className="absolute bottom-0 inset-x-0 bg-slate-900/70 text-white text-[8px] px-1 py-0.5 truncate text-center font-medium">
                          {preset.title}
                        </span>
                        {dishForm.image === preset.url && (
                          <div className="absolute inset-0 bg-[#C8102E]/30 flex items-center justify-center text-white">
                            <CheckCircle className="w-6 h-6 drop-shadow-md text-white" />
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Description</label>
                <textarea 
                  rows={2} 
                  value={dishForm.description} 
                  onChange={e => setDishForm({...dishForm, description: e.target.value})} 
                  placeholder="Fresh ingredients, flavor profile..." 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 resize-none focus:outline-[#C8102E]" 
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-bold transition">Cancel</button>
                <button type="submit" className={`flex-1 ${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-3 rounded-xl font-bold shadow-md ${currentTheme.shadowAccent} transition`}>Save Dish</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Add Staff with Gallery Photo Picker & Device Upload */}
      {activeModal === 'staff' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-['Playfair_Display',serif]">Add Staff with Gallery Photo</h3>
                <p className="text-xs text-slate-500">Pick from staff photo gallery or upload employee portrait from device.</p>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition"><X className="w-4 h-4" /></button>
            </div>

            <form onSubmit={handleCreateStaff} className="space-y-5 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Full Name *</label>
                <input 
                  type="text" 
                  required 
                  value={staffForm.name} 
                  onChange={e => setStaffForm({...staffForm, name: e.target.value})} 
                  placeholder="e.g. Bimal Thapa" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Role *</label>
                  <input 
                    type="text" 
                    required 
                    value={staffForm.role} 
                    onChange={e => setStaffForm({...staffForm, role: e.target.value})} 
                    placeholder="e.g. Executive Chef"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Salary (NPR) *</label>
                  <input 
                    type="number" 
                    required 
                    value={staffForm.salary} 
                    onChange={e => setStaffForm({...staffForm, salary: Number(e.target.value)})} 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    value={staffForm.phone} 
                    onChange={e => setStaffForm({...staffForm, phone: e.target.value})} 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    value={staffForm.email} 
                    onChange={e => setStaffForm({...staffForm, email: e.target.value})} 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                  />
                </div>
              </div>

              {/* Staff Photo Selection */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="font-bold uppercase text-slate-600 flex items-center gap-2">
                    <Camera className="w-4 h-4 text-[#C8102E]" />
                    <span>Select Staff Portrait</span>
                  </label>
                  <label className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-red-50 hover:bg-red-100 text-[#C8102E] rounded-xl cursor-pointer text-xs font-bold border border-red-200 transition shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload from Device Gallery</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={e => handleImageFileUpload(e, 'staff')} 
                    />
                  </label>
                </div>

                {/* Selected Photo Preview */}
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-200 border-2 border-[#C8102E] shrink-0">
                    <img src={staffForm.image} alt="Selected" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Active Portrait</span>
                    <p className="text-xs text-slate-600 truncate mt-1">Ready for staff profile</p>
                  </div>
                </div>

                {/* Category Filter */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {staffCategories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setStaffGalleryCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                        staffGalleryCategory === cat 
                          ? 'bg-[#C8102E] text-white shadow-xs' 
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Preset Staff Photos */}
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-44 overflow-y-auto p-1 border border-slate-100 rounded-2xl">
                  {staffGalleryPresets
                    .filter(item => staffGalleryCategory === 'All' || item.category === staffGalleryCategory)
                    .map((preset, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setStaffForm({...staffForm, image: preset.url})}
                        className={`h-20 rounded-xl overflow-hidden cursor-pointer border-2 transition relative group ${
                          staffForm.image === preset.url 
                            ? 'border-[#C8102E] ring-2 ring-[#C8102E]/30 scale-102' 
                            : 'border-slate-200 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <img src={preset.url} alt={preset.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
                        <span className="absolute bottom-0 inset-x-0 bg-slate-900/70 text-white text-[8px] px-1 py-0.5 truncate text-center font-medium">
                          {preset.title}
                        </span>
                        {staffForm.image === preset.url && (
                          <div className="absolute inset-0 bg-[#C8102E]/30 flex items-center justify-center text-white">
                            <CheckCircle className="w-6 h-6 drop-shadow-md text-white" />
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-bold transition">Cancel</button>
                <button type="submit" className={`flex-1 ${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-3 rounded-xl font-bold shadow-md ${currentTheme.shadowAccent} transition`}>Save Staff</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Add Table with Custom Table Number */}
      {activeModal === 'table' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 p-8 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-['Playfair_Display',serif]">Add Custom Table</h3>
                <p className="text-xs text-slate-500">Set table number, section label, and guest capacity.</p>
              </div>
              <button type="button" onClick={() => setActiveModal(null)} className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition" aria-label="Close Add Table modal">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateTable} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="add-table-number" className="block font-bold uppercase text-slate-500 mb-1">Table Number *</label>
                  <input
                    id="add-table-number"
                    type="text"
                    required
                    placeholder="e.g. 5, 12, VIP-1"
                    value={tableForm.tableNumber}
                    onChange={e => setTableForm({ ...tableForm, tableNumber: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="add-table-seats" className="block font-bold uppercase text-slate-500 mb-1">Seats *</label>
                  <input
                    id="add-table-seats"
                    type="number"
                    min={1}
                    max={40}
                    required
                    value={tableForm.seats}
                    onChange={e => setTableForm({ ...tableForm, seats: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="add-table-zone" className="block font-bold uppercase text-slate-500 mb-1">Area / Zone (Optional)</label>
                <input
                  id="add-table-zone"
                  type="text"
                  placeholder="e.g. Rooftop View, Garden, Indoor VIP"
                  value={tableForm.zone}
                  onChange={e => setTableForm({ ...tableForm, zone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900"
                />
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase text-slate-400">Preview</span>
                <span className="font-bold text-slate-900">{formatTableDisplayName(tableForm.tableNumber || '1', tableForm.zone)}</span>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold">Cancel</button>
                <button type="submit" className={`flex-1 ${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-3 rounded-xl font-bold shadow-md ${currentTheme.shadowAccent} transition`}>Save Table</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3B. Customize Existing Table Number Modal */}
      {editingTable && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 p-8 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-['Playfair_Display',serif]">Customize Table Number</h3>
                <p className="text-xs text-slate-500">Changes update QR Menu, POS, and Nepali KDS voice announcements.</p>
              </div>
              <button type="button" onClick={() => setEditingTable(null)} className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition" aria-label="Close Customize Table modal">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleUpdateTable} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="edit-table-number" className="block font-bold uppercase text-slate-500 mb-1">Table Number *</label>
                  <input
                    id="edit-table-number"
                    type="text"
                    required
                    placeholder="e.g. 15"
                    value={editingTable.tableNumber}
                    onChange={e => setEditingTable({ ...editingTable, tableNumber: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="edit-table-seats" className="block font-bold uppercase text-slate-500 mb-1">Seats *</label>
                  <input
                    id="edit-table-seats"
                    type="number"
                    min={1}
                    max={40}
                    required
                    value={editingTable.seats}
                    onChange={e => setEditingTable({ ...editingTable, seats: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="edit-table-zone" className="block font-bold uppercase text-slate-500 mb-1">Area / Zone (Optional)</label>
                <input
                  id="edit-table-zone"
                  type="text"
                  placeholder="e.g. Terrace Lounge, Indoor VIP"
                  value={editingTable.zone}
                  onChange={e => setEditingTable({ ...editingTable, zone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900"
                />
              </div>
              <div>
                <label htmlFor="edit-table-status" className="block font-bold uppercase text-slate-500 mb-1">Table Status</label>
                <select
                  id="edit-table-status"
                  value={editingTable.status}
                  onChange={e => setEditingTable({ ...editingTable, status: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-semibold"
                >
                  <option value="Available">Available</option>
                  <option value="Occupied">Occupied</option>
                  <option value="Reserved">Reserved</option>
                </select>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase text-slate-400">Preview</span>
                <span className="font-bold text-slate-900">{formatTableDisplayName(editingTable.tableNumber || '1', editingTable.zone)}</span>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setEditingTable(null)} className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold">Cancel</button>
                <button type="submit" className={`flex-1 ${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-3 rounded-xl font-bold shadow-md ${currentTheme.shadowAccent} transition`}>Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. Add Customer */}
      {activeModal === 'customer' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 p-8 shadow-2xl space-y-6">
            <h3 className="text-xl font-bold text-slate-900 font-['Playfair_Display',serif]">Add Customer</h3>
            <form onSubmit={handleCreateCustomer} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Name</label>
                <input type="text" required value={customerForm.name} onChange={e => setCustomerForm({...customerForm, name: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900" />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Phone</label>
                <input type="tel" required value={customerForm.phone} onChange={e => setCustomerForm({...customerForm, phone: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold">Cancel</button>
                <button type="submit" className={`flex-1 ${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-3 rounded-xl font-bold shadow-md ${currentTheme.shadowAccent} transition`}>Save Customer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Add Inventory */}
      {activeModal === 'inventory' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 p-8 shadow-2xl space-y-6">
            <h3 className="text-xl font-bold text-slate-900 font-['Playfair_Display',serif]">Add Stock Item</h3>
            <form onSubmit={handleCreateInventory} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Item Name</label>
                <input type="text" required value={inventoryForm.name} onChange={e => setInventoryForm({...inventoryForm, name: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Quantity</label>
                  <input type="number" required value={inventoryForm.stock} onChange={e => setInventoryForm({...inventoryForm, stock: Number(e.target.value)})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900" />
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Unit</label>
                  <input type="text" required value={inventoryForm.unit} onChange={e => setInventoryForm({...inventoryForm, unit: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900" />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold">Cancel</button>
                <button type="submit" className={`flex-1 ${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-3 rounded-xl font-bold shadow-md ${currentTheme.shadowAccent} transition`}>Save Stock</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. Add Expense */}
      {activeModal === 'expense' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 p-8 shadow-2xl space-y-6">
            <h3 className="text-xl font-bold text-slate-900 font-['Playfair_Display',serif]">Record Expense</h3>
            <form onSubmit={handleAddExpense} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Category</label>
                <input type="text" required value={expenseForm.category} onChange={e => setExpenseForm({...expenseForm, category: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900" />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Amount (NPR)</label>
                <input type="number" required value={expenseForm.amount} onChange={e => setExpenseForm({...expenseForm, amount: Number(e.target.value)})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold">Cancel</button>
                <button type="submit" className={`flex-1 ${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-3 rounded-xl font-bold shadow-md ${currentTheme.shadowAccent} transition`}>Record Expense</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. Edit / Customize Dish Modal with Photo Gallery & Upload */}
      {editingDish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-['Playfair_Display',serif]">Customize Dish & Photo</h3>
                <p className="text-xs text-slate-500">Edit details or change photo using the gallery / device upload.</p>
              </div>
              <button onClick={() => setEditingDish(null)} className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition"><X className="w-4 h-4" /></button>
            </div>

            <form onSubmit={handleUpdateDish} className="space-y-5 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Dish Name *</label>
                <input 
                  type="text" 
                  required 
                  value={editingDish.name} 
                  onChange={e => setEditingDish({...editingDish, name: e.target.value})} 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Category</label>
                  <select 
                    value={editingDish.category} 
                    onChange={e => setEditingDish({...editingDish, category: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-slate-900 focus:outline-[#C8102E]"
                  >
                    {foodCategories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Price (NPR) *</label>
                  <input 
                    type="number" 
                    required 
                    value={editingDish.price} 
                    onChange={e => setEditingDish({...editingDish, price: Number(e.target.value)})} 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Cost (NPR)</label>
                  <input 
                    type="number" 
                    value={editingDish.cost || ''} 
                    onChange={e => setEditingDish({...editingDish, cost: Number(e.target.value)})} 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                  />
                </div>
              </div>

              {/* Photo Customization Section */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="font-bold uppercase text-slate-600 flex items-center gap-2">
                    <Camera className="w-4 h-4 text-[#C8102E]" />
                    <span>Change Dish Photo</span>
                  </label>
                  <label className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-red-50 hover:bg-red-100 text-[#C8102E] rounded-xl cursor-pointer text-xs font-bold border border-red-200 transition shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload from Device Gallery</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={e => handleImageFileUpload(e, 'editDish')} 
                    />
                  </label>
                </div>

                {/* Selected Photo Preview */}
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-200 border border-slate-300 shrink-0">
                    <img src={editingDish.image} alt={editingDish.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Current Photo</span>
                    <p className="text-xs text-slate-600 truncate mt-1">{editingDish.name}</p>
                  </div>
                </div>

                {/* Gallery Filter */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {foodCategories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFoodGalleryCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                        foodGalleryCategory === cat 
                          ? 'bg-[#C8102E] text-white shadow-xs' 
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Photo Grid */}
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-48 overflow-y-auto p-1 border border-slate-100 rounded-2xl">
                  {foodGalleryPresets
                    .filter(item => foodGalleryCategory === 'All' || item.category === foodGalleryCategory)
                    .map((preset, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setEditingDish({...editingDish, image: preset.url})}
                        className={`h-20 rounded-xl overflow-hidden cursor-pointer border-2 transition relative group ${
                          editingDish.image === preset.url 
                            ? 'border-[#C8102E] ring-2 ring-[#C8102E]/30 scale-102' 
                            : 'border-slate-200 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <img src={preset.url} alt={preset.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
                        <span className="absolute bottom-0 inset-x-0 bg-slate-900/70 text-white text-[8px] px-1 py-0.5 truncate text-center font-medium">
                          {preset.title}
                        </span>
                        {editingDish.image === preset.url && (
                          <div className="absolute inset-0 bg-[#C8102E]/30 flex items-center justify-center text-white">
                            <CheckCircle className="w-6 h-6 drop-shadow-md text-white" />
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Description</label>
                <textarea 
                  rows={2} 
                  value={editingDish.description || ''} 
                  onChange={e => setEditingDish({...editingDish, description: e.target.value})} 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 resize-none focus:outline-[#C8102E]" 
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setEditingDish(null)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-bold transition">Cancel</button>
                <button type="submit" className={`flex-1 ${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-3 rounded-xl font-bold shadow-md ${currentTheme.shadowAccent} transition`}>Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 8. Edit / Customize Staff Modal with Photo Gallery & Upload */}
      {editingStaff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-['Playfair_Display',serif]">Customize Staff & Photo</h3>
                <p className="text-xs text-slate-500">Edit details or change portrait photo from gallery or device.</p>
              </div>
              <button onClick={() => setEditingStaff(null)} className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition"><X className="w-4 h-4" /></button>
            </div>

            <form onSubmit={handleUpdateStaff} className="space-y-5 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Full Name *</label>
                <input 
                  type="text" 
                  required 
                  value={editingStaff.name} 
                  onChange={e => setEditingStaff({...editingStaff, name: e.target.value})} 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Role *</label>
                  <input 
                    type="text" 
                    required 
                    value={editingStaff.role} 
                    onChange={e => setEditingStaff({...editingStaff, role: e.target.value})} 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Salary (NPR) *</label>
                  <input 
                    type="number" 
                    required 
                    value={editingStaff.salary} 
                    onChange={e => setEditingStaff({...editingStaff, salary: Number(e.target.value)})} 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    value={editingStaff.phone || ''} 
                    onChange={e => setEditingStaff({...editingStaff, phone: e.target.value})} 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    value={editingStaff.email || ''} 
                    onChange={e => setEditingStaff({...editingStaff, email: e.target.value})} 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-[#C8102E]" 
                  />
                </div>
              </div>

              {/* Portrait Selection */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="font-bold uppercase text-slate-600 flex items-center gap-2">
                    <Camera className="w-4 h-4 text-[#C8102E]" />
                    <span>Change Portrait Photo</span>
                  </label>
                  <label className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-red-50 hover:bg-red-100 text-[#C8102E] rounded-xl cursor-pointer text-xs font-bold border border-red-200 transition shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload from Device Gallery</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={e => handleImageFileUpload(e, 'editStaff')} 
                    />
                  </label>
                </div>

                {/* Selected Portrait Preview */}
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-200 border-2 border-[#C8102E] shrink-0">
                    <img src={editingStaff.image} alt={editingStaff.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Current Portrait</span>
                    <p className="text-xs text-slate-600 truncate mt-1">{editingStaff.name}</p>
                  </div>
                </div>

                {/* Category Filter */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {staffCategories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setStaffGalleryCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                        staffGalleryCategory === cat 
                          ? 'bg-[#C8102E] text-white shadow-xs' 
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Preset Staff Photos */}
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-44 overflow-y-auto p-1 border border-slate-100 rounded-2xl">
                  {staffGalleryPresets
                    .filter(item => staffGalleryCategory === 'All' || item.category === staffGalleryCategory)
                    .map((preset, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setEditingStaff({...editingStaff, image: preset.url})}
                        className={`h-20 rounded-xl overflow-hidden cursor-pointer border-2 transition relative group ${
                          editingStaff.image === preset.url 
                            ? 'border-[#C8102E] ring-2 ring-[#C8102E]/30 scale-102' 
                            : 'border-slate-200 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <img src={preset.url} alt={preset.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
                        <span className="absolute bottom-0 inset-x-0 bg-slate-900/70 text-white text-[8px] px-1 py-0.5 truncate text-center font-medium">
                          {preset.title}
                        </span>
                        {editingStaff.image === preset.url && (
                          <div className="absolute inset-0 bg-[#C8102E]/30 flex items-center justify-center text-white">
                            <CheckCircle className="w-6 h-6 drop-shadow-md text-white" />
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setEditingStaff(null)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-bold transition">Cancel</button>
                <button type="submit" className={`flex-1 ${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-3 rounded-xl font-bold shadow-md ${currentTheme.shadowAccent} transition`}>Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 9. In-App Safe Delete Confirmation Modal (NO window.confirm!) */}
      {deleteConfirm && deleteConfirm.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 p-8 shadow-2xl space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center mx-auto text-rose-600">
              <Trash2 className="w-8 h-8 animate-pulse" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-900 font-['Playfair_Display',serif]">
                {deleteConfirm.isBulk ? `Clear All ${deleteConfirm.name}?` : `Delete "${deleteConfirm.name}"?`}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {deleteConfirm.isBulk 
                  ? `Are you sure you want to remove all ${deleteConfirm.name}? You can customize and add new items anytime.`
                  : `Are you sure you want to permanently delete "${deleteConfirm.name}" from your ELVORA system? This action cannot be undone.`
                }
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                type="button" 
                onClick={() => setDeleteConfirm(null)} 
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3.5 rounded-xl font-bold text-xs transition"
              >
                Cancel
              </button>
              <button 
                type="button" 
                onClick={executeDelete} 
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white py-3.5 rounded-xl font-bold text-xs shadow-md shadow-rose-600/30 transition flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>{deleteConfirm.isBulk ? 'Yes, Clear All' : 'Yes, Delete'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 10. Quick Edit Your Name, Café Name, Location & WhatsApp Modal */}
      {activeModal === 'profile' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn">
          <div className={`w-full max-w-md rounded-3xl border p-6 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto ${
            isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold font-['Playfair_Display',serif]">Edit Café Details & Profile</h3>
                <p className="text-xs text-slate-500">Update your name, café name, location, and WhatsApp number.</p>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition"><X className="w-4 h-4" /></button>
            </div>

            <form onSubmit={handleSaveProfileAndCafe} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                  placeholder="Enter your name"
                  className={`w-full border rounded-xl px-4 py-3 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Café / Restaurant Name *</label>
                <input
                  type="text"
                  required
                  value={profileForm.cafeName}
                  onChange={e => setProfileForm({ ...profileForm, cafeName: e.target.value })}
                  placeholder="Enter your café name"
                  className={`w-full border rounded-xl px-4 py-3 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Café Location / Address *</label>
                <input
                  type="text"
                  required
                  value={profileForm.address}
                  onChange={e => setProfileForm({ ...profileForm, address: e.target.value })}
                  placeholder="e.g. Durbar Marg, Kathmandu"
                  className={`w-full border rounded-xl px-4 py-3 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">WhatsApp Number *</label>
                <input
                  type="text"
                  value={profileForm.whatsapp}
                  onChange={e => setProfileForm({ ...profileForm, whatsapp: e.target.value })}
                  placeholder="+977-9801122334"
                  className={`w-full border rounded-xl px-4 py-3 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-bold transition">Cancel</button>
                <button type="submit" className={`flex-1 ${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-3 rounded-xl font-bold shadow-md ${currentTheme.shadowAccent} transition`}>Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 11. Real Scannable Menu QR Code Modal */}
      {qrModalTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
          <div className="w-full max-w-md bg-white text-slate-900 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xl space-y-5 text-center">
            <div className="flex items-center justify-between text-left">
              <div>
                <h3 className="text-xl font-extrabold font-['Playfair_Display',serif]">Real Scannable Menu QR</h3>
                <p className="text-xs text-slate-500">{qrModalTarget.tableName}</p>
              </div>
              <button onClick={() => setQrModalTarget(null)} className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 space-y-3">
              <p className="font-extrabold text-sm text-slate-900">
                {restaurant?.name || localStorage.getItem('elvora_cafe_name') || 'ELVORA Café & Kitchen'}
              </p>
              <div className="w-56 h-56 mx-auto bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-center">
                <img src={qrModalTarget.dataUrl} alt={`QR Code for ${qrModalTarget.tableName}`} className="w-full h-full object-contain" />
              </div>
              <div className="space-y-1 text-[11px] text-slate-600">
                <p className="flex items-center justify-center gap-1 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#C8102E]" />
                  <span>{restaurant?.address || localStorage.getItem('elvora_cafe_location') || 'Kathmandu, Nepal'}</span>
                </p>
                {(restaurant?.whatsapp || localStorage.getItem('elvora_cafe_whatsapp')) && (
                  <p className="flex items-center justify-center gap-1 text-emerald-700 font-semibold">
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp: {restaurant?.whatsapp || localStorage.getItem('elvora_cafe_whatsapp')}</span>
                  </p>
                )}
              </div>
              <p className="text-[10px] text-slate-400 break-all font-mono bg-white px-2.5 py-1.5 rounded-lg border border-slate-200">
                {qrModalTarget.url}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(qrModalTarget.url);
                  showSuccess('Real QR Menu link copied!');
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Link</span>
              </button>
              <a
                href={qrModalTarget.dataUrl}
                download={`elvora-qr-${qrModalTarget.tableId || 'menu'}.png`}
                className="bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition"
              >
                <Download className="w-4 h-4" />
                <span>Download QR</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                const target = qrModalTarget;
                setQrModalTarget(null);
                onPreviewQrMenu?.(target.tableId, target.tableName);
              }}
              className={`w-full ${currentTheme.primaryBg} ${currentTheme.primaryHover} text-white py-3.5 rounded-xl font-bold text-xs shadow-md ${currentTheme.shadowAccent} flex items-center justify-center gap-2 transition`}
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Live Customer QR Menu</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

