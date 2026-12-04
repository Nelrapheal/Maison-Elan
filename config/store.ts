export const STORE_CONFIG = {
  name: 'MAISON ÉLAN',
  tagline: 'Wear the moment. Own the presence.',
  established: 2022,
  location: 'Victoria Island, Lagos, Nigeria',
  shortLocation: 'Lagos, Nigeria',
  currency: {
    code: 'NGN',
    symbol: '₦',
    locale: 'en-NG',
  },
  delivery: {
    standardFee: 5000,
    freeThreshold: 150000,
    estimatedWindow: '2–4 business days within Lagos · 3–6 business days nationwide',
  },
  contact: {
    // Replace with your live business WhatsApp number in international format (digits only)
    whatsappNumber: '2348000000000',
    whatsappDisplay: '+234 800 000 0000',
    email: 'atelier@maisonelan-demo.example',
    instagramHandle: '@maisonelan.lagos',
    instagramUrl: 'https://instagram.com',
    studioAddress: '14 Adeola Odeku Street, Victoria Island, Lagos, Nigeria',
    studioHours: 'Monday – Saturday, 10:00 – 19:00 WAT',
  },
  features: {
    isDemoMode: true,
    onlinePaymentEnabled: false,
    emailServiceConfigured: false,
  },
} as const;
