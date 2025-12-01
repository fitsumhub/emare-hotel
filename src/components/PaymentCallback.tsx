import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ChapaService from '@/lib/chapaService';

interface PaymentCallbackProps {
  txRef?: string;
}

export const PaymentCallback: React.FC<PaymentCallbackProps> = ({ txRef }) => {
  const [paymentStatus, setPaymentStatus] = useState<'loading' | 'success' | 'failed'>('loading');
  const [paymentData, setPaymentData] = useState<any>(null);
  const [error, setError] = useState<string>('');
  const navigate = useNavigate();

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        // Get transaction reference from URL params if not provided
        const urlParams = new URLSearchParams(window.location.search);
        const transactionRef = txRef || urlParams.get('tx_ref') || urlParams.get('transaction_id');
        
        if (!transactionRef) {
          setError('No transaction reference found');
          setPaymentStatus('failed');
          return;
        }

        // Verify payment with Chapa
        const response = await ChapaService.verifyPayment(transactionRef);
        
        if (response.status === 'success') {
          // For now, verifyPayment returns a rich object directly
          setPaymentData(response);
          setPaymentStatus('success');
        } else {
          setError('Payment verification failed');
          setPaymentStatus('failed');
        }
      } catch (error) {
        console.error('Payment verification error:', error);
        setError('Unable to verify payment');
        setPaymentStatus('failed');
      }
    };

    verifyPayment();
  }, [txRef]);

  const handleReturnHome = () => {
    navigate('/');
  };

  const handleViewOrder = () => {
    // Navigate to order details or receipt
    navigate('/orders');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-coffee-dark">
            Payment Status
          </CardTitle>
          <CardDescription>
            {paymentStatus === 'loading' && 'Verifying your payment...'}
            {paymentStatus === 'success' && 'Payment completed successfully!'}
            {paymentStatus === 'failed' && 'Payment verification failed'}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Status Icon */}
          <div className="flex justify-center">
            {paymentStatus === 'loading' && (
              <Loader2 className="h-16 w-16 text-amber-600 animate-spin" />
            )}
            {paymentStatus === 'success' && (
              <CheckCircle className="h-16 w-16 text-green-600" />
            )}
            {paymentStatus === 'failed' && (
              <XCircle className="h-16 w-16 text-red-600" />
            )}
          </div>

          {/* Payment Details */}
          {paymentStatus === 'success' && paymentData && (
            <div className="space-y-3 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h3 className="font-semibold text-green-800">Payment Details</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Amount:</span>
                  <span className="font-medium">{paymentData.amount} {paymentData.currency}</span>
                </div>
                <div className="flex justify-between">
                  <span>Transaction ID:</span>
                  <span className="font-mono text-xs">{paymentData.transaction_id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <span className="text-green-600 font-medium">{paymentData.status}</span>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {paymentStatus === 'failed' && error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            {paymentStatus === 'success' && (
              <>
                <Button onClick={handleViewOrder} className="w-full">
                  View Order Details
                </Button>
                <Button variant="outline" onClick={handleReturnHome} className="w-full">
                  Return to Home
                </Button>
              </>
            )}
            
            {paymentStatus === 'failed' && (
              <Button onClick={handleReturnHome} className="w-full">
                Try Again
              </Button>
            )}
          </div>

          {/* Additional Info */}
          {paymentStatus === 'success' && (
            <div className="text-center text-sm text-gray-600">
              <p>Thank you for your payment!</p>
              <p>Your order has been confirmed and will be processed shortly.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentCallback;
