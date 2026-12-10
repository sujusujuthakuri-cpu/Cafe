export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  inStock: boolean;
  prepTime: string;
  description: string;
}

export interface Table {
  id: string;
  branchId: string;
  name: string;
  seats: number;
  status: 'Available' | 'Occupied' | 'Reserved' | 'Billed';
  currentOrder: string | null;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  restaurantId: string;
  branchId: string;
  tableId: string;
  tableName: string;
  type: 'Dine-In' | 'Takeaway' | 'Delivery';
  status: 'Pending' | 'Preparing' | 'Ready' | 'Completed' | 'Cancelled';
  items: OrderItem[];
  subtotal: number;
  vat: number;
  serviceCharge: number;
  total: number;
  customerName: string;
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  restaurantId: string;
  name: string;
  unit: string;
  stock: number;
  minStock: number;
  costPerUnit: number;
  supplier: string;
}

export interface Employee {
  id: string;
  restaurantId: string;
  name: string;
  role: string;
  phone: string;
  salary: number;
  status: 'Active' | 'On Leave';
}

export interface Branch {
  id: string;
  restaurantId: string;
  name: string;
  location: string;
  tablesCount: number;
  status: 'Open' | 'Closed';
}

export interface RestaurantUser {
  id: string;
  name: string;
  email: string;
  role: string;
  restaurantId: string;
  branchId: string;
}
