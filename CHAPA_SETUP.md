# Chapa Payment Integration Setup

This document explains how to set up Chapa payment integration for the Emare Hotel project using the Chapa Checkout (frontend) integration.

## 🚀 Features

- **Web Payments**: Credit cards, bank transfers
- **Mobile Payments**: Telebirr, M-Pesa, Amole, CBEBirr, Coopay-Ebirr, AwashBirr
- **Frontend Integration**: Direct browser integration
- **Full TypeScript Support**

## 📋 Prerequisites

1. **Chapa Account**: Sign up at [https://dashboard.chapa.co/](https://dashboard.chapa.co/)
2. **API Keys**: Get your test and live API keys from the dashboard
3. **Modern Browser**: Chrome, Firefox, Safari, Edge

## 🔧 Installation

No additional packages needed! The integration uses the Chapa Checkout JavaScript SDK loaded dynamically.

## ⚙️ Configuration

### 1. Environment Variables (Optional)

Create a `.env.local` file in your project root:

```env
# Chapa Payment Configuration
# Get your keys from https://dashboard.chapa.co/
VITE_CHAPA_PUBLIC_KEY=CHASECK_TEST-your-public-key-here

# For production, use:
# VITE_CHAPA_PUBLIC_KEY=CHASECK_LIVE-your-live-public-key
```

### 2. Update Configuration

Edit `src/config/chapa.ts` to use your actual API keys:

```typescript
export const CHAPA_CONFIG = {
  PUBLIC_KEY: import.meta.env.VITE_CHAPA_PUBLIC_KEY || 'CHASECK_TEST-your-public-key-here',
  // ... other config
};
```

**Or simply edit the PUBLIC_KEY directly in the config file:**

## 💳 Payment Methods

### Web Payments
- Credit/Debit Cards
- Bank Transfers
- Mobile Money (via web interface)

### Direct Mobile Payments
- **Telebirr**: Ethiopian mobile payment
- **M-Pesa**: Kenyan mobile payment
- **Amole**: Ethiopian mobile payment
- **CBEBirr**: Commercial Bank of Ethiopia
- **Coopay-Ebirr**: Cooperative Bank
- **AwashBirr**: Awash Bank

## 🔄 Payment Flow

### 1. Initialize Payment
```typescript
import ChapaService from '@/lib/chapaService';

const paymentData = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  phoneNumber: '0912345678',
  amount: 100,
  currency: 'ETB'
};

// Web payment
const response = await ChapaService.initializePayment(paymentData);

// Mobile payment
const response = await ChapaService.initializeDirectCharge(paymentData, 'telebirr');
```

### 2. Verify Payment
```typescript
const verification = await ChapaService.verifyPayment(txRef);
```

### 3. Handle Callbacks
The system automatically handles payment callbacks and redirects users to success/failure pages.

## 🛠️ Usage Examples

### Basic Payment Integration

```typescript
// Initialize payment
const handlePayment = async () => {
  try {
    // Load Chapa script if not already loaded
    await ChapaService.loadChapaScript();
    
    await ChapaService.initializePayment({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phoneNumber: '0912345678',
      amount: 150,
      currency: 'ETB'
    });
    
    // Payment modal will open automatically
  } catch (error) {
    console.error('Payment failed:', error);
  }
};
```

### Payment with Callbacks

```typescript
const handlePaymentWithCallbacks = async () => {
  try {
    await ChapaService.loadChapaScript();
    
    await ChapaService.initializePayment({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phoneNumber: '0912345678',
      amount: 150,
      currency: 'ETB',
      callbackUrl: 'https://yoursite.com/payment-callback',
      returnUrl: 'https://yoursite.com/payment-success'
    });
  } catch (error) {
    console.error('Payment failed:', error);
  }
};
```

### Verify Payment (Frontend)

```typescript
const verifyPayment = async (txRef: string) => {
  try {
    const response = await ChapaService.verifyPayment(txRef);
    console.log('Payment verified:', response);
  } catch (error) {
    console.error('Verification failed:', error);
  }
};
```

## 🔍 Transaction Management

### Get All Transactions
```typescript
const transactions = await ChapaService.getAllTransactions();
```

### Get Transaction Logs
```typescript
const logs = await ChapaService.getTransactionLogs('TX-123456');
```

### Bank Transfers
```typescript
const transfer = await ChapaService.createTransfer({
  account_name: 'John Doe',
  account_number: '1234567890',
  amount: '100',
  currency: 'ETB',
  reference: 'REF-123',
  bank_code: 656
});
```

## 🧪 Testing

### Test Cards
Use these test card numbers for testing:

- **Visa**: 4000000000000002
- **Mastercard**: 5555555555554444
- **Expiry**: Any future date
- **CVV**: Any 3 digits

### Test Mobile Numbers
- **Telebirr**: 0912345678
- **M-Pesa**: 254712345678

## 🚀 Production Deployment

1. **Update API Keys**: Use live keys from Chapa dashboard
2. **Update URLs**: Set correct callback and return URLs
3. **SSL Certificate**: Ensure HTTPS is enabled
4. **Webhook Configuration**: Set up webhook endpoints for payment notifications

## 📞 Support

- **Chapa Documentation**: [https://developer.chapa.co/](https://developer.chapa.co/)
- **Chapa Support**: [https://dashboard.chapa.co/support](https://dashboard.chapa.co/support)
- **GitHub Repository**: [https://github.com/Chapa-Et/chapa-nodejs](https://github.com/Chapa-Et/chapa-nodejs)

## 🔒 Security Notes

- Never expose your secret key in client-side code
- Always verify payments on the server side
- Use HTTPS in production
- Implement proper error handling
- Log all payment attempts for audit purposes

## 📝 License

This integration uses the Chapa Node.js SDK which is MIT licensed.
