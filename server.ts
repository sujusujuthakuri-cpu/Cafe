import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import fs from 'fs';
import os from 'os';
import crypto from 'crypto';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const geminiApiKey = process.env.GEMINI_API_KEY || '';
const ai = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// speechMetadata and speechConfig require v1beta on @google/genai >= 3.0.0
const ttsAi = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

const ALLOWED_TTS_VOICES = new Set(['Kore', 'Puck', 'Charon', 'Zephyr', 'Fenrir']);
const ttsAudioCache = new Map<string, { audioBase64: string; mimeType: string }>();
const TTS_DISK_CACHE_DIR = path.join(os.tmpdir(), 'elvora-nepali-tts-cache');
try {
  fs.mkdirSync(TTS_DISK_CACHE_DIR, { recursive: true });
} catch {
  // Ignore if tmpdir is read-only
}

// Comprehensive ELVORA Standard SaaS Database with Full CRUD Support
let db = {
  users: [
    { id: 'u1', name: 'Cafe Owner', email: 'owner@elvora.com.np', role: 'Owner', restaurantId: 'r1', branchId: 'b1' },
    { id: 'u2', name: 'Sunita Gurung', email: 'sunita@elvora.com.np', role: 'Manager', restaurantId: 'r1', branchId: 'b1' },
    { id: 'u3', name: 'Puja Karki', email: 'puja@elvora.com.np', role: 'Cashier', restaurantId: 'r1', branchId: 'b1' },
  ],
  restaurants: [
    { 
      id: 'r1', 
      name: 'ELVORA Café & Kitchen', 
      businessType: 'Restaurant & Café',
      ownerName: 'Cafe Owner',
      phone: '+977-1-4221199', 
      whatsapp: '+977-9801122334',
      email: 'support@elvora.com.np',
      address: 'Durbar Marg, Kathmandu',
      city: 'Kathmandu',
      district: 'Kathmandu',
      province: 'Bagmati Province',
      mapsUrl: '',
      panNumber: '609876541',
      vatNumber: '130987654',
      currency: 'NPR', 
      timezone: 'Asia/Kathmandu',
      vatRate: 13, 
      serviceCharge: 10, 
      openingHours: '08:00 AM - 10:00 PM',
      plan: 'Standard', 
      status: 'Active' 
    }
  ],
  branches: [
    { id: 'b1', restaurantId: 'r1', name: 'Durbar Marg Flagship', location: 'Kathmandu', tablesCount: 18, status: 'Open' },
    { id: 'b2', restaurantId: 'r1', name: 'Thamel Outlet', location: 'Kathmandu', tablesCount: 12, status: 'Open' },
  ],
  menu: [
    { id: 'm1', restaurantId: 'r1', name: 'Signature Buff Jhol Momo', category: 'Momo & Appetizers', price: 380, cost: 150, inStock: true, prepTime: '15 mins', image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80', description: 'Juicy water buffalo dumplings served in warm sesame-tomato hot broth.' },
    { id: 'm2', restaurantId: 'r1', name: 'Crispy Chicken Sekuwa', category: 'Grill & BBQ', price: 550, cost: 220, inStock: true, prepTime: '20 mins', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80', description: 'Traditional Nepali campfire-style charcoal grilled marinated chicken.' },
    { id: 'm3', restaurantId: 'r1', name: 'Thakali Khaja Set (Non-Veg)', category: 'Nepali Thali', price: 750, cost: 310, inStock: true, prepTime: '10 mins', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80', description: 'Authentic Mustang style set with organic rice, local goat curry, Gundruk, dal, and pickles.' },
    { id: 'm4', restaurantId: 'r1', name: 'Newari Khaja Set (Samay Baji)', category: 'Specialty', price: 680, cost: 280, inStock: true, prepTime: '12 mins', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80', description: 'Beaten rice, spiced black eyed peas, marinated smoked meat, egg, and Bara.' },
    { id: 'm5', restaurantId: 'r1', name: 'Masala Chiya (Spiced Tea)', category: 'Beverages', price: 90, cost: 25, inStock: true, prepTime: '5 mins', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80', description: 'Rich Nepali mountain tea brewed with cardamom, ginger, and fresh milk.' },
    { id: 'm6', restaurantId: 'r1', name: 'Everest Cold Brew Coffee', category: 'Beverages', price: 320, cost: 90, inStock: true, prepTime: '5 mins', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80', description: 'Single-origin Arabica cold brew from the hills of Ilam.' },
  ],
  tables: [
    { id: 't1', branchId: 'b1', tableNumber: '1', zone: 'Indoor VIP', name: 'Table 1 (Indoor VIP)', seats: 4, status: 'Occupied', currentOrder: 'ord-101' },
    { id: 't2', branchId: 'b1', tableNumber: '2', zone: 'Indoor', name: 'Table 2 (Indoor)', seats: 2, status: 'Available', currentOrder: null },
    { id: 't3', branchId: 'b1', tableNumber: '3', zone: 'Rooftop View', name: 'Table 3 (Rooftop View)', seats: 6, status: 'Reserved', currentOrder: null },
    { id: 't4', branchId: 'b1', tableNumber: '4', zone: 'Garden', name: 'Table 4 (Garden)', seats: 4, status: 'Available', currentOrder: null },
  ],
  reservations: [
    { id: 'res-1', restaurantId: 'r1', customerName: 'Aarav Adhikari', phone: '+977-9841112233', date: '2026-12-10', time: '19:30', guests: 4, tableId: 't3', tableName: 'Table 3 (Rooftop View)', status: 'Confirmed', notes: 'Anniversary dinner' }
  ],
  orders: [
    {
      id: 'ord-101',
      restaurantId: 'r1',
      branchId: 'b1',
      tableId: 't1',
      tableName: 'Table 1 (Indoor VIP)',
      type: 'Dine-In',
      status: 'Pending',
      items: [
        { id: 'm1', name: 'Signature Buff Jhol Momo', price: 380, quantity: 2 },
        { id: 'm5', name: 'Masala Chiya (Spiced Tea)', price: 90, quantity: 2 },
      ],
      subtotal: 940,
      vat: 122.2,
      serviceCharge: 94,
      total: 1156.2,
      customerName: 'Aarav Adhikari',
      paymentStatus: 'Unpaid',
      createdAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
    }
  ],
  inventory: [
    { id: 'inv-1', restaurantId: 'r1', name: 'Buff Meat (Fresh)', category: 'Raw Materials', unit: 'Kg', stock: 45, minStock: 15, costPerUnit: 650, supplier: 'Himalayan Meat Mart' },
    { id: 'inv-2', restaurantId: 'r1', name: 'Basmati Rice (Organic)', category: 'Ingredients', unit: 'Kg', stock: 120, minStock: 30, costPerUnit: 140, supplier: 'Agro Nepal Ltd' },
    { id: 'inv-3', restaurantId: 'r1', name: 'Chicken Whole', category: 'Raw Materials', unit: 'Kg', stock: 35, minStock: 10, costPerUnit: 420, supplier: 'Valley Poultry' },
  ],
  suppliers: [
    { id: 'sup-1', restaurantId: 'r1', name: 'Himalayan Meat Mart', contactPerson: 'Ram Shrestha', phone: '+977-9841001122', email: 'meatmart@gmail.com', category: 'Raw Meat', outstanding: 12500 },
    { id: 'sup-2', restaurantId: 'r1', name: 'Agro Nepal Ltd', contactPerson: 'Sita Sharma', phone: '+977-9801122334', email: 'agronepal@gmail.com', category: 'Grains & Rice', outstanding: 0 },
  ],
  purchases: [
    { id: 'po-1', restaurantId: 'r1', supplierId: 'sup-1', supplierName: 'Himalayan Meat Mart', items: 'Buff Meat 50 Kg', total: 32500, status: 'Received', date: '2026-12-08' }
  ],
  finance: [
    { id: 'fin-1', restaurantId: 'r1', type: 'Income', category: 'Dine-In Sales', amount: 48250, date: '2026-12-10', method: 'Cash & FonePay', reference: 'POS-BATCH-01' },
    { id: 'fin-2', restaurantId: 'r1', type: 'Expense', category: 'Raw Material Purchase', amount: 32500, date: '2026-12-08', method: 'Bank Transfer', reference: 'PO-1' },
  ],
  customers: [
    { id: 'cust-1', restaurantId: 'r1', name: 'Aarav Adhikari', phone: '+977-9841112233', email: 'aarav@gmail.com', totalSpent: 11562, visits: 8, loyaltyPoints: 340 },
    { id: 'cust-2', restaurantId: 'r1', name: 'Priya Sharma', phone: '+977-9802223344', email: 'priya@gmail.com', totalSpent: 8400, visits: 5, loyaltyPoints: 210 },
  ],
  staff: [
    { id: 'emp-1', restaurantId: 'r1', name: 'Bimal Thapa', role: 'Head Chef', phone: '+977-9841223344', email: 'bimal@elvora.com.np', salary: 45000, image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80', status: 'Active' },
    { id: 'emp-2', restaurantId: 'r1', name: 'Puja Karki', role: 'Cashier / Front Desk', phone: '+977-9801122332', email: 'puja@elvora.com.np', salary: 32000, image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80', status: 'Active' },
  ],
  notifications: [],
  activityLogs: [],
  trash: [] as any[]
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));
  app.use(express.urlencoded({ extended: true, limit: '25mb' }));

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'ELVORA API', timestamp: new Date().toISOString() });
  });

  app.get('/api/tts/status', (req, res) => {
    res.json({
      available: Boolean(ttsAi),
      model: 'gemini-3.8-flash-lite-tts',
      defaultVoice: 'Kore',
      allowedVoices: ['Kore', 'Puck', 'Charon', 'Zephyr', 'Fenrir'],
    });
  });

  app.post('/api/tts/nepali', async (req, res) => {
    if (!ttsAi) {
      return res.status(503).json({
        error: 'Real Nepali AI voice requires GEMINI_API_KEY in Settings > Secrets.',
      });
    }

    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!rawText) {
      return res.status(400).json({ error: 'Text is required for speech generation.' });
    }

    const requestedVoice = typeof req.body?.voiceName === 'string' ? req.body.voiceName.trim() : 'Kore';
    const voiceName = ALLOWED_TTS_VOICES.has(requestedVoice) ? requestedVoice : 'Kore';
    const defaultNaturalStyle =
      'Clear, natural, warm, polite everyday Kathmandu Nepali hospitality voice, normal balanced speaking tone, effortless fluent pronunciation';
    const style =
      typeof req.body?.style === 'string' && req.body.style.trim()
        ? req.body.style.trim()
        : defaultNaturalStyle;

    const cacheKey = `${voiceName}::${rawText}`;
    const cached = ttsAudioCache.get(cacheKey);
    if (cached) {
      return res.json({
        success: true,
        cached: true,
        voiceName,
        mimeType: cached.mimeType,
        audioBase64: cached.audioBase64,
      });
    }

    const diskCacheHash = crypto.createHash('sha1').update(`${cacheKey}::${style}`).digest('hex');
    const diskCachePath = path.join(TTS_DISK_CACHE_DIR, `${diskCacheHash}.json`);
    try {
      if (fs.existsSync(diskCachePath)) {
        const diskData = JSON.parse(fs.readFileSync(diskCachePath, 'utf8'));
        if (diskData?.audioBase64) {
          ttsAudioCache.set(cacheKey, {
            audioBase64: diskData.audioBase64,
            mimeType: diskData.mimeType || 'audio/wav',
          });
          return res.json({
            success: true,
            cached: true,
            voiceName,
            mimeType: diskData.mimeType || 'audio/wav',
            audioBase64: diskData.audioBase64,
          });
        }
      }
    } catch {
      // Ignore corrupt cache entries
    }

    const synthesizeWithModel = async (model: string) => {
      return ttsAi.models.generateContent({
        model,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: rawText,
                speechMetadata: { style },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });
    };

    try {
      let response;
      try {
        response = await synthesizeWithModel('gemini-3.8-flash-lite-tts');
      } catch (primaryErr: any) {
        if (primaryErr?.status === 429) {
          response = await synthesizeWithModel('gemini-3.8-flash-tts');
        } else {
          throw primaryErr;
        }
      }

      const part = response.candidates?.[0]?.content?.parts?.[0];
      const audioBase64 = part?.inlineData?.data;
      const mimeType = part?.inlineData?.mimeType || 'audio/wav';

      if (!audioBase64) {
        return res.status(502).json({
          error: 'TTS model returned no audio data.',
        });
      }

      if (ttsAudioCache.size >= 120) {
        const oldestKey = ttsAudioCache.keys().next().value;
        if (oldestKey) ttsAudioCache.delete(oldestKey);
      }
      ttsAudioCache.set(cacheKey, { audioBase64, mimeType });
      try {
        fs.writeFileSync(diskCachePath, JSON.stringify({ audioBase64, mimeType }), 'utf8');
      } catch {
        // Ignore non-fatal disk cache errors
      }

      return res.json({
        success: true,
        cached: false,
        voiceName,
        mimeType,
        audioBase64,
      });
    } catch (err: any) {
      console.error('Gemini Nepali TTS error:', err);
      const status = typeof err?.status === 'number' ? err.status : 502;
      return res.status(status).json({
        error: err?.message || 'Failed to synthesize Nepali deep voice audio.',
      });
    }
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, name, cafeName } = req.body;
    let user = db.users.find(u => u.email.toLowerCase() === (email || '').toLowerCase());
    if (!user) {
      user = {
        id: 'u-' + Date.now(),
        name: (name && name.trim()) || (email ? email.split('@')[0] : 'Cafe Owner'),
        email: email || 'owner@elvora.com.np',
        role: 'Owner',
        restaurantId: 'r1',
        branchId: 'b1'
      };
      db.users.push(user);
    } else if (name && name.trim()) {
      user.name = name.trim();
    }

    if (cafeName && cafeName.trim()) {
      db.restaurants[0].name = cafeName.trim();
    }
    if (name && name.trim()) {
      db.restaurants[0].ownerName = name.trim();
    }

    res.json({ success: true, user, restaurant: db.restaurants[0], token: 'elvora-jwt-token-' + user.id });
  });

  app.post('/api/auth/register', (req, res) => {
    const { name, email, restaurantName, phone, plan } = req.body;
    const cleanName = (name && name.trim()) || 'Cafe Owner';
    const cleanCafe = (restaurantName && restaurantName.trim()) || 'ELVORA Café & Kitchen';
    const newUser = {
      id: 'u-' + Date.now(),
      name: cleanName,
      email: email || 'owner@elvora.com.np',
      role: 'Owner',
      restaurantId: 'r1',
      branchId: 'b1'
    };
    db.users.push(newUser);
    db.restaurants[0] = {
      ...db.restaurants[0],
      name: cleanCafe,
      ownerName: cleanName,
      phone: phone || db.restaurants[0].phone,
      plan: plan || db.restaurants[0].plan
    };
    res.json({ success: true, user: newUser, restaurant: db.restaurants[0], token: 'elvora-jwt-token-' + newUser.id });
  });

  app.put('/api/profile', (req, res) => {
    const { id, name, cafeName, email, phone, whatsapp, address, mapsUrl } = req.body;
    if (name && name.trim()) {
      db.restaurants[0].ownerName = name.trim();
      const targetUser = db.users.find(u => u.id === id) || db.users[0];
      if (targetUser) targetUser.name = name.trim();
    }
    if (cafeName && cafeName.trim()) {
      db.restaurants[0].name = cafeName.trim();
    }
    if (phone !== undefined) db.restaurants[0].phone = phone;
    if (whatsapp !== undefined) db.restaurants[0].whatsapp = whatsapp;
    if (address !== undefined) db.restaurants[0].address = address;
    if (mapsUrl !== undefined) db.restaurants[0].mapsUrl = mapsUrl;
    if (email && email.trim()) {
      const targetUser = db.users.find(u => u.id === id) || db.users[0];
      if (targetUser) targetUser.email = email.trim();
    }
    const updatedUser = db.users.find(u => u.id === id) || db.users[0];
    res.json({ success: true, user: updatedUser, restaurant: db.restaurants[0] });
  });

  app.get('/api/restaurant', (req, res) => {
    res.json(db.restaurants[0]);
  });

  app.get('/api/public/qr-menu', (req, res) => {
    res.json({
      restaurant: db.restaurants[0],
      menu: db.menu.filter(m => m.inStock !== false),
      tables: db.tables,
    });
  });

  app.put('/api/restaurant', (req, res) => {
    db.restaurants[0] = { ...db.restaurants[0], ...req.body };
    if (req.body.ownerName && db.users[0]) {
      db.users[0].name = req.body.ownerName;
    }
    res.json({ success: true, restaurant: db.restaurants[0] });
  });

  // --- MENU CRUD ---
  app.get('/api/menu', (req, res) => res.json(db.menu));
  app.post('/api/menu', (req, res) => {
    const item = { 
      id: 'm-' + Date.now(), 
      restaurantId: 'r1', 
      image: req.body.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
      ...req.body 
    };
    db.menu.push(item);
    res.json({ success: true, item });
  });
  app.put('/api/menu/:id', (req, res) => {
    db.menu = db.menu.map(m => m.id === req.params.id ? { ...m, ...req.body } : m);
    res.json({ success: true });
  });
  app.delete('/api/menu/:id', (req, res) => {
    db.menu = db.menu.filter(m => m.id !== req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/menu', (req, res) => {
    db.menu = [];
    res.json({ success: true });
  });

  // --- STAFF CRUD ---
  app.get('/api/staff', (req, res) => res.json(db.staff));
  app.post('/api/staff', (req, res) => {
    const st = {
      id: 'emp-' + Date.now(),
      restaurantId: 'r1',
      image: req.body.image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      status: 'Active',
      ...req.body
    };
    db.staff.push(st);
    res.json({ success: true, staff: st });
  });
  app.put('/api/staff/:id', (req, res) => {
    db.staff = db.staff.map(s => s.id === req.params.id ? { ...s, ...req.body } : s);
    res.json({ success: true });
  });
  app.delete('/api/staff/:id', (req, res) => {
    db.staff = db.staff.filter(s => s.id !== req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/staff', (req, res) => {
    db.staff = [];
    res.json({ success: true });
  });

  // --- TABLES CRUD ---
  app.get('/api/tables', (req, res) => res.json(db.tables));
  app.post('/api/tables', (req, res) => {
    const rawNumber = req.body.tableNumber !== undefined ? String(req.body.tableNumber).trim() : '';
    const rawZone = req.body.zone !== undefined ? String(req.body.zone).trim() : '';
    const computedName = req.body.name && String(req.body.name).trim()
      ? String(req.body.name).trim()
      : rawZone
        ? `Table ${rawNumber || db.tables.length + 1} (${rawZone})`
        : `Table ${rawNumber || db.tables.length + 1}`;
    const t = {
      id: 't-' + Date.now(),
      branchId: 'b1',
      status: 'Available',
      currentOrder: null,
      ...req.body,
      tableNumber: rawNumber,
      zone: rawZone,
      name: computedName,
    };
    db.tables.push(t);
    res.json({ success: true, table: t });
  });
  app.put('/api/tables/:id', (req, res) => {
    let updatedTable: any = null;
    db.tables = db.tables.map(t => {
      if (t.id !== req.params.id) return t;
      const nextNumber = req.body.tableNumber !== undefined ? String(req.body.tableNumber).trim() : (t as any).tableNumber || '';
      const nextZone = req.body.zone !== undefined ? String(req.body.zone).trim() : (t as any).zone || '';
      const nextName = req.body.name && String(req.body.name).trim()
        ? String(req.body.name).trim()
        : nextZone
          ? `Table ${nextNumber} (${nextZone})`
          : `Table ${nextNumber}`;
      updatedTable = {
        ...t,
        ...req.body,
        tableNumber: nextNumber,
        zone: nextZone,
        name: nextName,
      };
      return updatedTable;
    });
    if (updatedTable) {
      db.orders = db.orders.map(o =>
        o.tableId === req.params.id && o.status !== 'Completed'
          ? { ...o, tableName: updatedTable.name }
          : o
      );
      db.reservations = db.reservations.map(r =>
        r.tableId === req.params.id ? { ...r, tableName: updatedTable.name } : r
      );
    }
    res.json({ success: true, table: updatedTable });
  });
  app.delete('/api/tables/:id', (req, res) => {
    db.tables = db.tables.filter(t => t.id !== req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/tables', (req, res) => {
    db.tables = [];
    res.json({ success: true });
  });

  // --- CUSTOMERS CRUD ---
  app.get('/api/customers', (req, res) => res.json(db.customers));
  app.post('/api/customers', (req, res) => {
    const c = { id: 'cust-' + Date.now(), restaurantId: 'r1', totalSpent: 0, visits: 1, loyaltyPoints: 50, ...req.body };
    db.customers.push(c);
    res.json({ success: true, customer: c });
  });
  app.put('/api/customers/:id', (req, res) => {
    db.customers = db.customers.map(cust => cust.id === req.params.id ? { ...cust, ...req.body } : cust);
    res.json({ success: true });
  });
  app.delete('/api/customers/:id', (req, res) => {
    db.customers = db.customers.filter(c => c.id !== req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/customers', (req, res) => {
    db.customers = [];
    res.json({ success: true });
  });

  // --- INVENTORY CRUD ---
  app.get('/api/inventory', (req, res) => res.json(db.inventory));
  app.post('/api/inventory', (req, res) => {
    const inv = { id: 'inv-' + Date.now(), restaurantId: 'r1', ...req.body };
    db.inventory.push(inv);
    res.json({ success: true, inventory: inv });
  });
  app.put('/api/inventory/:id', (req, res) => {
    db.inventory = db.inventory.map(i => i.id === req.params.id ? { ...i, ...req.body } : i);
    res.json({ success: true });
  });
  app.delete('/api/inventory/:id', (req, res) => {
    db.inventory = db.inventory.filter(i => i.id !== req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/inventory', (req, res) => {
    db.inventory = [];
    res.json({ success: true });
  });

  // --- FINANCE CRUD ---
  app.get('/api/finance', (req, res) => res.json(db.finance));
  app.post('/api/finance', (req, res) => {
    const rec = { id: 'fin-' + Date.now(), restaurantId: 'r1', date: new Date().toISOString().split('T')[0], ...req.body };
    db.finance.unshift(rec);
    res.json({ success: true, finance: rec });
  });
  app.delete('/api/finance/:id', (req, res) => {
    db.finance = db.finance.filter(f => f.id !== req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/finance', (req, res) => {
    db.finance = [];
    res.json({ success: true });
  });

  // --- ORDERS ---
  app.get('/api/orders', (req, res) => res.json(db.orders));
  app.post('/api/orders', (req, res) => {
    const { tableId, tableName, type, items, customerName, source } = req.body;
    let subtotal = 0;
    (items || []).forEach((i: any) => { subtotal += (i.price || 0) * (i.quantity || 1); });
    const vat = subtotal * 0.13;
    const serviceCharge = subtotal * 0.10;
    const total = subtotal + vat + serviceCharge;

    const newOrder = {
      id: 'ord-' + Date.now(),
      restaurantId: 'r1',
      branchId: 'b1',
      tableId: tableId || null,
      tableName: tableName || 'Walk-In',
      type: type || 'Dine-In',
      source: source || 'POS',
      status: 'Pending',
      items,
      subtotal,
      vat,
      serviceCharge,
      total,
      customerName: customerName || 'Valued Guest',
      paymentStatus: 'Unpaid',
      createdAt: new Date().toISOString()
    };
    db.orders.unshift(newOrder);
    res.json({ success: true, order: newOrder });
  });
  app.put('/api/orders/:id', (req, res) => {
    db.orders = db.orders.map(o => o.id === req.params.id ? { ...o, ...req.body } : o);
    res.json({ success: true, order: db.orders.find(o => o.id === req.params.id) });
  });
  app.delete('/api/orders/:id', (req, res) => {
    db.orders = db.orders.filter(o => o.id !== req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/orders', (req, res) => {
    db.orders = [];
    res.json({ success: true });
  });


  app.get('/api/reservations', (req, res) => res.json(db.reservations));
  app.get('/api/suppliers', (req, res) => res.json(db.suppliers));
  app.get('/api/purchases', (req, res) => res.json(db.purchases));

  app.get('/api/analytics/summary', (req, res) => {
    const totalSales = db.orders.reduce((acc, o) => acc + (o.status !== 'Cancelled' ? o.total : 0), 0);
    const totalPurchases = db.purchases.reduce((acc, p) => acc + (p.total || 0), 0);
    const totalIncome = db.finance.filter(f => f.type === 'Income').reduce((acc, f) => acc + (f.amount || 0), 0);
    const totalVAT = db.orders.reduce((acc, o) => acc + (o.status !== 'Cancelled' ? o.vat : 0), 0);
    const completedOrdersCount = db.orders.filter(o => o.status === 'Completed').length;
    const activeOrdersCount = db.orders.filter(o => o.status === 'Pending' || o.status === 'Preparing' || o.status === 'Ready').length;

    res.json({
      dailyAverageSales: Math.round(totalSales / 7),
      todaysSales: Math.round(totalSales),
      todaysPurchases: Math.round(totalPurchases),
      todaysIncome: Math.round(totalIncome),
      totalVAT: Math.round(totalVAT),
      completedOrdersCount,
      activeOrdersCount,
      pendingOrdersCount: db.orders.filter(o => o.status === 'Pending').length,
      cancelledOrdersCount: db.orders.filter(o => o.status === 'Cancelled').length,
      activeTables: db.tables.filter(t => t.status === 'Occupied').length,
      totalTables: db.tables.length,
      lowStockItemsCount: db.inventory.filter(i => i.stock <= i.minStock).length
    });
  });

  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' }
  });
  app.use(vite.middlewares);

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => {
    console.log(`ELVORA Server running on http://localhost:${port}`);
  });
}

startServer();
