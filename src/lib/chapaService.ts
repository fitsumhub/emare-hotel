// Chapa Frontend Integration Service
// This service handles Chapa payments on the frontend using Chapa Checkout

import { CHAPA_CONFIG } from '@/config/chapa';

export interface PaymentData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  amount: number;
  currency?: string;
  txRef?: string;
  callbackUrl?: string;
  returnUrl?: string;
  // Enhanced features
  splitPayment?: SplitPaymentData[];
  metadata?: Record<string, unknown>;
  customerInfo?: CustomerInfo;
}

export interface SplitPaymentData {
  account_name: string;
  account_number: string;
  amount: number;
  bank_code: number;
  reference: string;
}

export interface CustomerInfo {
  id?: string;
  address?: string;
  city?: string;
  country?: string;
  postal_code?: string;
}

export interface PaymentVerification {
  status: 'success' | 'failed' | 'pending';
  txRef: string;
  amount: number;
  currency: string;
  customer: {
    email: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
  };
  paymentMethod: string;
  createdAt: string;
  metadata?: Record<string, unknown>;
}

export interface ChapaResponse {
  message: string;
  status: string;
  data: {
    checkout_url: string;
  };
}

export interface ChapaCheckoutConfig {
  publicKey: string;
  amount: number;
  currency: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  tx_ref: string;
  callback_url: string;
  return_url: string;
  customization?: {
    title?: string;
    description?: string;
    logo?: string;
  };
  meta?: Record<string, unknown>;
  onSuccess?: (response: unknown) => void;
  onError?: (error: unknown) => void;
  onClose?: () => void;
}

export class ChapaService {
  private static publicKey = CHAPA_CONFIG.PUBLIC_KEY;

  /**
   * Generate a unique transaction reference
   */
  static generateTxRef(): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 15);
    return `EMARE-${timestamp}-${random}`.toUpperCase();
  }

  /**
   * Initialize Chapa Checkout
   */
  static async initializePayment(paymentData: PaymentData): Promise<void> {
    // Ensure Chapa script is loaded
    await ChapaService.loadChapaScript();
    
    return new Promise((resolve, reject) => {
        
        // Check if Chapa Checkout is loaded
        if (typeof window === 'undefined' || !window.ChapaCheckout || typeof window.ChapaCheckout.configure !== 'function') {
          reject(new Error('Chapa Checkout is not loaded properly. Please try again.'));
          return;
        }

      const txRef = paymentData.txRef || this.generateTxRef();
      
      // Store payment data for verification
      this.storePayment(txRef, paymentData);
      
      const config: ChapaCheckoutConfig = {
        publicKey: this.publicKey,
        amount: paymentData.amount,
        currency: paymentData.currency || 'ETB',
        email: paymentData.email,
        first_name: paymentData.firstName,
        last_name: paymentData.lastName,
        phone_number: paymentData.phoneNumber,
        tx_ref: txRef,
        callback_url: paymentData.callbackUrl || CHAPA_CONFIG.CALLBACK_URL,
        return_url: paymentData.returnUrl || CHAPA_CONFIG.RETURN_URL,
        customization: CHAPA_CONFIG.CUSTOMIZATION,
        meta: {
          order_type: 'hotel_order',
          timestamp: new Date().toISOString()
        },
        onSuccess: (response: unknown) => {
          console.log('Payment successful:', response);
          resolve();
        },
        onError: (error: unknown) => {
          console.error('Payment failed:', error);
          reject(error);
        },
        onClose: () => {
          console.log('Payment modal closed');
          reject(new Error('Payment cancelled by user'));
        }
      };

      // Initialize Chapa Checkout
      const chapaCheckout = window.ChapaCheckout.configure({
        publicKey: this.publicKey,
      });

      chapaCheckout.open(config);
    });
  }

  /**
   * Load Chapa Checkout script
   */
  static loadChapaScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      // Check if already loaded and functional
      if (window.ChapaCheckout && typeof window.ChapaCheckout.configure === 'function') {
        resolve();
        return;
      }

      // Check if script is already being loaded
      if (document.querySelector('script[src*="chapa"]')) {
        // Wait for it to load
        const checkLoaded = () => {
          if (window.ChapaCheckout && typeof window.ChapaCheckout.configure === 'function') {
            resolve();
          } else {
            setTimeout(checkLoaded, 100);
          }
        };
        checkLoaded();
        return;
      }

      // Load the script
      const script = document.createElement('script');
      script.src = CHAPA_CONFIG.SCRIPT_URL;
      script.async = true;
      script.onload = () => {
        // Wait a bit for the script to initialize
        setTimeout(() => {
          if (window.ChapaCheckout && typeof window.ChapaCheckout.configure === 'function') {
            resolve();
          } else {
            reject(new Error('ChapaCheckout not available after script load'));
          }
        }, 200);
      };
      script.onerror = () => {
        reject(new Error('Failed to load Chapa Checkout script'));
      };
      
      document.head.appendChild(script);
    });
  }

  /**
   * Enhanced payment verification with detailed response
   */
  static async verifyPayment(txRef: string): Promise<PaymentVerification> {
    // In a real application, this would be a backend API call
    // For now, we'll simulate a detailed verification response
    const storedPayment = this.getStoredPayment(txRef);
    
    if (storedPayment) {
      return {
        status: 'success',
        txRef: txRef,
        amount: storedPayment.amount,
        currency: storedPayment.currency || 'ETB',
        customer: {
          email: storedPayment.email,
          firstName: storedPayment.firstName,
          lastName: storedPayment.lastName,
          phoneNumber: storedPayment.phoneNumber
        },
        paymentMethod: 'chapa_checkout',
        createdAt: new Date().toISOString(),
        metadata: storedPayment.metadata
      };
    }
    
    return {
      status: 'failed',
      txRef: txRef,
      amount: 0,
      currency: 'ETB',
      customer: {
        email: '',
        firstName: '',
        lastName: '',
        phoneNumber: ''
      },
      paymentMethod: 'unknown',
      createdAt: new Date().toISOString()
    };
  }

  /**
   * Store payment data for verification
   */
  private static storePayment(txRef: string, paymentData: PaymentData): void {
    const paymentRecord = {
      txRef,
      ...paymentData,
      timestamp: new Date().toISOString()
    };
    
    const existingPayments = JSON.parse(localStorage.getItem('chapaPayments') || '[]');
    existingPayments.push(paymentRecord);
    localStorage.setItem('chapaPayments', JSON.stringify(existingPayments));
  }

  /**
   * Retrieve stored payment data
   */
  private static getStoredPayment(txRef: string): PaymentData | null {
    const payments = JSON.parse(localStorage.getItem('chapaPayments') || '[]');
    return payments.find((p: PaymentData & { txRef: string }) => p.txRef === txRef) || null;
  }

  /**
   * Get payment methods available
   */
  static getPaymentMethods() {
    return [
      { id: 'web', name: 'Web Payment', description: 'Credit cards, bank transfers' },
      { id: 'telebirr', name: 'Telebirr', description: 'Ethiopian mobile payment' },
      { id: 'mpesa', name: 'M-Pesa', description: 'Kenyan mobile payment' },
      { id: 'amole', name: 'Amole', description: 'Ethiopian mobile payment' }
    ];
  }

  /**
   * Get all payment transactions (for admin dashboard)
   */
  static getAllPayments(): PaymentVerification[] {
    const payments = JSON.parse(localStorage.getItem('chapaPayments') || '[]');
    return payments.map((payment: PaymentData & { txRef: string; timestamp: string }) => ({
      status: 'success' as const,
      txRef: payment.txRef,
      amount: payment.amount,
      currency: payment.currency || 'ETB',
      customer: {
        email: payment.email,
        firstName: payment.firstName,
        lastName: payment.lastName,
        phoneNumber: payment.phoneNumber
      },
      paymentMethod: 'chapa_checkout',
      createdAt: payment.timestamp,
      metadata: payment.metadata
    }));
  }

  /**
   * Get payment statistics
   */
  static getPaymentStats() {
    const payments = this.getAllPayments();
    const totalAmount = payments.reduce((sum, payment) => sum + payment.amount, 0);
    const successfulPayments = payments.filter(p => p.status === 'success');
    
    return {
      totalTransactions: payments.length,
      successfulTransactions: successfulPayments.length,
      totalAmount: totalAmount,
      averageAmount: payments.length > 0 ? totalAmount / payments.length : 0,
      currency: 'ETB'
    };
  }

  /**
   * Enhanced transaction reference generation (like Node.js SDK)
   */
  static generateAdvancedTxRef(options?: {
    removePrefix?: boolean;
    prefix?: string;
    size?: number;
  }): string {
    const {
      removePrefix = false,
      prefix = 'EMARE',
      size = 15
    } = options || {};

    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, size);
    const txRef = `${prefix}-${timestamp}-${random}`.toUpperCase();
    
    return removePrefix ? `${timestamp}-${random}`.toUpperCase() : txRef;
  }

  /**
   * Validate payment data
   */
  static validatePaymentData(paymentData: PaymentData): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    if (!paymentData.firstName?.trim()) {
      errors.push('First name is required');
    }
    
    if (!paymentData.lastName?.trim()) {
      errors.push('Last name is required');
    }
    
    if (!paymentData.email?.trim()) {
      errors.push('Email is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(paymentData.email)) {
      errors.push('Invalid email format');
    }
    
    if (!paymentData.phoneNumber?.trim()) {
      errors.push('Phone number is required');
    }
    
    if (!paymentData.amount || paymentData.amount <= 0) {
      errors.push('Amount must be greater than 0');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

// Chapa Checkout type definition
interface ChapaCheckout {
  configure: (config: { publicKey: string }) => {
    open: (options: ChapaCheckoutConfig) => void;
  };
}

declare const window: Window & {
  ChapaCheckout?: ChapaCheckout;
};

export default ChapaService;