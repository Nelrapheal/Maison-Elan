export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  image: string;
  imagePosition?: string;
  size: string;
  color: string;
  colorHex: string;
  quantity: number;
}

export type OrderStatus =
  | 'Pending WhatsApp Confirmation'
  | 'Confirmed'
  | 'Processing'
  | 'Dispatched'
  | 'Delivered'
  | 'Cancelled';

export interface CheckoutFormInput {
  fullName: string;
  email: string;
  phone: string;
  state: string;
  city: string;
  address: string;
  instructions?: string;
}

export interface OrderRecord {
  id: string;
  reference: string;
  createdAt: string;
  customer: CheckoutFormInput;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: 'whatsapp' | 'online';
  paymentStatus: 'unpaid_whatsapp_pending' | 'paid' | 'awaiting_transfer';
  status: OrderStatus;
  whatsappMessage: string;
}
