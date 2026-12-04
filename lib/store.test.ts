import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatNaira,
  calculateDeliveryFee,
  calculateCartTotals,
} from './currency';
import {
  addToCartPure,
  updateQuantityPure,
  removeFromCartPure,
  getCartItemKey,
  getCartItemCount,
} from './cart';
import { filterAndSortProducts } from './catalog';
import { validateCheckoutForm } from './validation';
import {
  generateOrderReference,
  formatWhatsAppOrderMessage,
  buildWhatsAppUrl,
} from './whatsapp';
import { INITIAL_PRODUCTS } from '../data/products';
import { CartItem } from '../types/order';

const sampleCartItem: CartItem = {
  productId: 'me-clo-01',
  slug: 'the-elan-sculpted-dress',
  name: 'The Élan Sculpted Dress',
  category: 'Clothing',
  price: 68000,
  image: '/images/clothing_sculpted_dress_1796421698832.jpg',
  size: 'M',
  color: 'Espresso',
  colorHex: '#3B2B23',
  quantity: 1,
};

test('formats Nigerian naira accurately', () => {
  assert.equal(formatNaira(68000), '₦68,000');
  assert.equal(formatNaira(150000), '₦150,000');
  assert.equal(formatNaira(0), '₦0');
});

test('calculates complimentary delivery above ₦150,000 threshold', () => {
  assert.equal(calculateDeliveryFee(0), 0);
  assert.equal(calculateDeliveryFee(68000), 5000);
  assert.equal(calculateDeliveryFee(149999), 5000);
  assert.equal(calculateDeliveryFee(150000), 0);
  assert.equal(calculateDeliveryFee(220000), 0);
});

test('calculates cart totals and remaining free delivery threshold', () => {
  const below = calculateCartTotals([sampleCartItem]);
  assert.equal(below.subtotal, 68000);
  assert.equal(below.deliveryFee, 5000);
  assert.equal(below.total, 73000);
  assert.equal(below.qualifiesForFreeDelivery, false);
  assert.equal(below.amountToFreeDelivery, 82000);

  const above = calculateCartTotals([{ ...sampleCartItem, quantity: 3 }]);
  assert.equal(above.subtotal, 204000);
  assert.equal(above.deliveryFee, 0);
  assert.equal(above.total, 204000);
  assert.equal(above.qualifiesForFreeDelivery, true);
  assert.equal(above.amountToFreeDelivery, 0);
});

test('cart reducers merge matching variants and isolate distinct sizes/colours', () => {
  let cart = addToCartPure([], sampleCartItem);
  assert.equal(cart.length, 1);
  assert.equal(getCartItemCount(cart), 1);

  // Adding same variant increments quantity
  cart = addToCartPure(cart, sampleCartItem);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  // Adding different size creates separate line item
  cart = addToCartPure(cart, { ...sampleCartItem, size: 'L' });
  assert.equal(cart.length, 2);
  assert.equal(getCartItemCount(cart), 3);

  const keyM = getCartItemKey(sampleCartItem);
  cart = updateQuantityPure(cart, keyM, 4);
  assert.equal(cart[0].quantity, 4);

  cart = removeFromCartPure(cart, keyM);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].size, 'L');
});

test('catalogue has at least 16 products and filters/sorts accurately', () => {
  assert.ok(INITIAL_PRODUCTS.length >= 16);

  const bags = filterAndSortProducts(INITIAL_PRODUCTS, { category: 'Bags' });
  assert.equal(bags.length, 3);
  assert.ok(bags.every((p) => p.category === 'Bags'));

  const searched = filterAndSortProducts(INITIAL_PRODUCTS, {
    search: 'aurelia',
  });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].price, 125000);

  const priceAsc = filterAndSortProducts(INITIAL_PRODUCTS, {
    sort: 'price-asc',
  });
  for (let i = 1; i < priceAsc.length; i += 1) {
    assert.ok(priceAsc[i].price >= priceAsc[i - 1].price);
  }
});

test('checkout validation rejects missing or invalid fields', () => {
  const emptyResult = validateCheckoutForm({
    fullName: '',
    email: 'invalid-email',
    phone: '123',
    state: '',
    city: '',
    address: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.state);
  assert.ok(emptyResult.errors.city);
  assert.ok(emptyResult.errors.address);

  const validResult = validateCheckoutForm({
    fullName: 'Adaeze Nwosu',
    email: 'adaeze@example.com',
    phone: '08012345678',
    state: 'Lagos',
    city: 'Victoria Island',
    address: '10 Akin Adesola Street',
  });
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});

test('generates formatted WhatsApp order message and URL', () => {
  const ref = generateOrderReference(1);
  assert.equal(ref, 'ME-0001');

  const message = formatWhatsAppOrderMessage({
    reference: ref,
    customer: {
      fullName: 'Demo Customer',
      email: 'demo@example.com',
      phone: '08000000000',
      state: 'Lagos',
      city: 'Victoria Island',
      address: '14 Adeola Odeku Street',
    },
    items: [sampleCartItem],
    subtotal: 68000,
    deliveryFee: 5000,
    total: 73000,
  });

  assert.ok(message.includes('NEW ORDER — MAISON ÉLAN'));
  assert.ok(message.includes('Order reference: ME-0001'));
  assert.ok(message.includes('The Élan Sculpted Dress'));
  assert.ok(message.includes('Size: M'));
  assert.ok(message.includes('Colour: Espresso'));
  assert.ok(message.includes('TOTAL: ₦73,000'));

  const url = buildWhatsAppUrl(message, '2348000000000');
  assert.ok(url.startsWith('https://wa.me/2348000000000?text='));
  assert.ok(url.includes(encodeURIComponent('ME-0001')));
});
