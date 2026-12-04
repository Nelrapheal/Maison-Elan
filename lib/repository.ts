import { INITIAL_PRODUCTS } from '@/data/products';
import { INITIAL_DEMO_ORDERS } from '@/data/seedOrders';
import { OrderRecord, OrderStatus } from '@/types/order';
import { Product } from '@/types/product';

/**
 * Supabase-ready store repository abstraction.
 * In demo mode, persists locally via browser localStorage.
 * To connect Supabase later, replace these adapter methods with
 * @supabase/supabase-js queries against `products` and `orders` tables.
 */
const STORAGE_KEYS = {
  CART: 'maison_elan_cart_v1',
  WISHLIST: 'maison_elan_wishlist_v1',
  PRODUCTS: 'maison_elan_products_v1',
  ORDERS: 'maison_elan_orders_v1',
} as const;

function canUseStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export const StoreRepository = {
  getProducts(): Product[] {
    if (!canUseStorage()) return INITIAL_PRODUCTS;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (!raw) return INITIAL_PRODUCTS;
      const parsed = JSON.parse(raw) as Product[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  },

  saveProducts(products: Product[]): void {
    if (!canUseStorage()) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {
      // Ignore quota errors in demo mode
    }
  },

  getOrders(): OrderRecord[] {
    if (!canUseStorage()) return INITIAL_DEMO_ORDERS;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (!raw) return INITIAL_DEMO_ORDERS;
      const parsed = JSON.parse(raw) as OrderRecord[];
      return Array.isArray(parsed) ? parsed : INITIAL_DEMO_ORDERS;
    } catch {
      return INITIAL_DEMO_ORDERS;
    }
  },

  saveOrders(orders: OrderRecord[]): void {
    if (!canUseStorage()) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // Ignore quota errors in demo mode
    }
  },

  updateOrderStatus(orders: OrderRecord[], orderId: string, status: OrderStatus): OrderRecord[] {
    const updated = orders.map((order) =>
      order.id === orderId ? { ...order, status } : order
    );
    this.saveOrders(updated);
    return updated;
  },

  storageKeys: STORAGE_KEYS,
};
