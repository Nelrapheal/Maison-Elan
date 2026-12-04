import { CartItem } from '../types/order';

export function getCartItemKey(
  item: Pick<CartItem, 'productId' | 'size' | 'color'>
): string {
  return `${item.productId}::${item.size}::${item.color}`;
}

export function addToCartPure(
  current: CartItem[],
  incoming: CartItem
): CartItem[] {
  const safeQuantity = Math.max(1, Math.floor(incoming.quantity || 1));
  const incomingKey = getCartItemKey(incoming);
  const existingIndex = current.findIndex(
    (item) => getCartItemKey(item) === incomingKey
  );

  if (existingIndex === -1) {
    return [...current, { ...incoming, quantity: safeQuantity }];
  }

  return current.map((item, idx) =>
    idx === existingIndex
      ? { ...item, quantity: item.quantity + safeQuantity }
      : item
  );
}

export function updateQuantityPure(
  current: CartItem[],
  key: string,
  nextQuantity: number
): CartItem[] {
  if (nextQuantity <= 0) {
    return current.filter((item) => getCartItemKey(item) !== key);
  }
  const safeQuantity = Math.min(99, Math.floor(nextQuantity));
  return current.map((item) =>
    getCartItemKey(item) === key ? { ...item, quantity: safeQuantity } : item
  );
}

export function removeFromCartPure(
  current: CartItem[],
  key: string
): CartItem[] {
  return current.filter((item) => getCartItemKey(item) !== key);
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + Math.max(0, item.quantity), 0);
}
