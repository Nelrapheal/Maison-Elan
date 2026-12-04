import { STORE_CONFIG } from '../config/store';
import { CartItem } from '../types/order';

export function formatNaira(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${STORE_CONFIG.currency.symbol}${safe.toLocaleString('en-NG')}`;
}

export function calculateDeliveryFee(
  subtotal: number,
  threshold: number = STORE_CONFIG.delivery.freeThreshold,
  standardFee: number = STORE_CONFIG.delivery.standardFee
): number {
  if (subtotal <= 0) return 0;
  return subtotal >= threshold ? 0 : standardFee;
}

export function calculateCartTotals(items: CartItem[]): {
  subtotal: number;
  deliveryFee: number;
  total: number;
  amountToFreeDelivery: number;
  qualifiesForFreeDelivery: boolean;
} {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * Math.max(1, item.quantity),
    0
  );
  const deliveryFee = calculateDeliveryFee(subtotal);
  const total = subtotal + deliveryFee;
  const threshold = STORE_CONFIG.delivery.freeThreshold;
  const qualifiesForFreeDelivery = subtotal >= threshold;
  const amountToFreeDelivery = qualifiesForFreeDelivery
    ? 0
    : Math.max(0, threshold - subtotal);

  return {
    subtotal,
    deliveryFee,
    total,
    amountToFreeDelivery,
    qualifiesForFreeDelivery,
  };
}
