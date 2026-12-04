import { CheckoutFormInput } from '../types/order';

export type CheckoutFieldErrors = Partial<Record<keyof CheckoutFormInput, string>>;

export function validateCheckoutForm(input: CheckoutFormInput): {
  isValid: boolean;
  errors: CheckoutFieldErrors;
} {
  const errors: CheckoutFieldErrors = {};

  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const email = (input.email || '').trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = (input.phone || '').replace(/[^\d+]/g, '');
  if (!phoneDigits || phoneDigits.length < 10) {
    errors.phone = 'Please enter a valid Nigerian or international phone number.';
  }

  if (!input.state || input.state.trim().length < 2) {
    errors.state = 'Please select or enter a delivery state.';
  }

  if (!input.city || input.city.trim().length < 2) {
    errors.city = 'Please enter your delivery city or area.';
  }

  if (!input.address || input.address.trim().length < 6) {
    errors.address = 'Please enter your full street delivery address.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
