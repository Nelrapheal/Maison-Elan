import { STORE_CONFIG } from '../config/store';
import { CartItem, CheckoutFormInput } from '../types/order';
import { formatNaira } from './currency';

export function generateOrderReference(sequence?: number): string {
  if (typeof sequence === 'number' && Number.isFinite(sequence)) {
    return `ME-${String(Math.max(1, Math.floor(sequence))).padStart(4, '0')}`;
  }
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `ME-${randomSuffix}`;
}

export function formatWhatsAppOrderMessage(params: {
  reference: string;
  customer: CheckoutFormInput;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}): string {
  const { reference, customer, items, subtotal, deliveryFee, total } = params;

  const itemLines = items
    .map((item, idx) => {
      const linePrice = formatNaira(item.price * item.quantity);
      return [
        `${idx + 1}. ${item.name}`,
        `Size: ${item.size}`,
        `Colour: ${item.color}`,
        `Quantity: ${item.quantity}`,
        `Price: ${linePrice}`,
      ].join('\n');
    })
    .join('\n\n');

  const deliveryLabel =
    deliveryFee === 0 ? 'Complimentary (₦0)' : formatNaira(deliveryFee);

  const lines = [
    `NEW ORDER — ${STORE_CONFIG.name}`,
    '',
    `Order reference: ${reference}`,
    '',
    `Customer: ${customer.fullName.trim()}`,
    `Email: ${customer.email.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    '',
    'ITEMS:',
    '',
    itemLines,
    '',
    `Subtotal: ${formatNaira(subtotal)}`,
    `Delivery: ${deliveryLabel}`,
    '',
    `TOTAL: ${formatNaira(total)}`,
    '',
    'Delivery address:',
    `${customer.address.trim()}, ${customer.city.trim()}, ${customer.state.trim()}.`,
  ];

  if (customer.instructions && customer.instructions.trim()) {
    lines.push('', `Notes: ${customer.instructions.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = STORE_CONFIG.contact.whatsappNumber
): string {
  const cleanNumber = phoneNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
