// Chapa Frontend Configuration
// Get your keys from https://dashboard.chapa.co/

export const CHAPA_CONFIG = {
  // Your actual Chapa test keys
  PUBLIC_KEY: import.meta.env.VITE_CHAPA_PUBLIC_KEY || 'CHAPUBK_TEST-wDfinu2VRV4ZWn7xswrFmHwZAUarMCbs',
  SECRET_KEY: import.meta.env.VITE_CHAPA_SECRET_KEY || 'CHASECK_TEST-VYQHKkMtpKa3a6UjKbLTBqzWtpXW2pbQ',
  
  // Production keys (uncomment and use for production)
  // PUBLIC_KEY: 'CHAPUBK_LIVE-your-live-public-key',
  // SECRET_KEY: 'CHASECK_LIVE-your-live-secret-key',
  
  // URLs
  CALLBACK_URL: '/payment-callback',
  RETURN_URL: '/payment-success',
  
  // Currency
  CURRENCY: 'ETB',
  
  // Customization
  CUSTOMIZATION: {
    title: 'ኤማሬ ሆቴል - Hotel Payment',
    description: 'Payment for hotel services and restaurant orders',
    logo: '/favicon.ico'
  },
  
  // Script URL
  SCRIPT_URL: 'https://checkout.chapa.co/checkout.js'
};

export default CHAPA_CONFIG;
