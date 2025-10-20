// Chapa Checkout types
declare global {
  interface Window {
    ChapaCheckout: {
      configure: (config: { publicKey: string }) => {
        open: (options: {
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
          meta?: any;
          onSuccess?: (response: any) => void;
          onError?: (error: any) => void;
          onClose?: () => void;
        }) => void;
      };
    };
  }
}

export {};