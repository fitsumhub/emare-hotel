import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CreditCard, MapPin, Phone, User, Smartphone, Banknote } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import ChapaService from '@/lib/chapaService';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface Location {
  type: 'table' | 'room';
  number: string;
  deliveryFee: number;
}

interface ChapaPaymentProps {
  items: CartItem[];
  location: Location;
  subtotal: number;
  onPayment: (paymentData: unknown) => void;
  onBack: () => void;
}

export const ChapaPayment: React.FC<ChapaPaymentProps> = ({
  items,
  location,
  subtotal,
  onPayment,
  onBack
}) => {
  const [customerInfo, setCustomerInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState<'web' | 'telebirr' | 'mpesa' | 'Amole'>('web');
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee + location.deliveryFee;

  const handlePayment = async () => {
    setIsProcessing(true);
    
    try {
      // Load Chapa script if not already loaded
      await ChapaService.loadChapaScript();

      const paymentData = {
        firstName: customerInfo.firstName,
        lastName: customerInfo.lastName,
        email: customerInfo.email,
        phoneNumber: customerInfo.phoneNumber,
        amount: total,
        currency: 'ETB',
        callbackUrl: '/payment-callback',
        returnUrl: '/payment-success',
        metadata: {
          orderType: 'hotel_order',
          items: items.map(item => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.price
          })),
          location: location,
          timestamp: new Date().toISOString()
        }
      };

      // Validate payment data
      const validation = ChapaService.validatePaymentData(paymentData);
      if (!validation.isValid) {
        toast({
          title: "Validation Error",
          description: validation.errors.join(', '),
          variant: "destructive",
        });
        setIsProcessing(false);
        return;
      }

      if (paymentMethod === 'web') {
        // Web payment using Chapa Checkout
        await ChapaService.initializePayment(paymentData);
      } else {
        // For mobile payments, we'll use web payment as fallback
        // In a real implementation, you'd integrate with mobile payment APIs
        toast({
          title: "Mobile Payment",
          description: `${paymentMethod.toUpperCase()} integration coming soon. Using web payment instead.`,
        });
        
        await ChapaService.initializePayment(paymentData);
      }
    } catch (error) {
      console.error('Payment error:', error);
      toast({
        title: "Payment Failed",
        description: "Unable to process payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const isFormValid = Object.values(customerInfo).every(value => value.trim() !== '');

  return (
    <div className="space-y-6">
      {/* Order Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Order Summary
          </CardTitle>
          <CardDescription>
            {location.type === 'table' ? 'Table' : 'Room'} {location.number}
            {location.type === 'room' && (
              <Badge variant="secondary" className="ml-2">Room Delivery</Badge>
            )}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.name} × {item.quantity}</span>
                <span>{(item.price * item.quantity).toFixed(2)} ETB</span>
              </div>
            ))}
          </div>
          
          <Separator />
          
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{subtotal.toFixed(2)} ETB</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Service Fee (10%)</span>
              <span>{serviceFee.toFixed(2)} ETB</span>
            </div>
            {location.deliveryFee > 0 && (
              <div className="flex justify-between text-sm">
                <span>Delivery Fee</span>
                <span>{location.deliveryFee.toFixed(2)} ETB</span>
              </div>
            )}
            <Separator />
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>{total.toFixed(2)} ETB</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Customer Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Customer Information
          </CardTitle>
          <CardDescription>
            Enter your details for payment processing
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                placeholder="Enter first name"
                value={customerInfo.firstName}
                onChange={(e) => setCustomerInfo(prev => ({ ...prev, firstName: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                placeholder="Enter last name"
                value={customerInfo.lastName}
                onChange={(e) => setCustomerInfo(prev => ({ ...prev, lastName: e.target.value }))}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter email address"
              value={customerInfo.email}
              onChange={(e) => setCustomerInfo(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="Enter phone number"
              value={customerInfo.phoneNumber}
              onChange={(e) => setCustomerInfo(prev => ({ ...prev, phoneNumber: e.target.value }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Payment Method Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Method
          </CardTitle>
          <CardDescription>
            Choose your preferred payment method
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="paymentMethod">Select Payment Method</Label>
            <Select value={paymentMethod} onValueChange={(value: 'web' | 'telebirr' | 'mpesa' | 'Amole') => setPaymentMethod(value)}>
              <SelectTrigger>
                <SelectValue placeholder="Choose payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="web">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    Web Payment (Cards & Bank Transfer)
                  </div>
                </SelectItem>
                <SelectItem value="telebirr">
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4" />
                    Telebirr
                  </div>
                </SelectItem>
                <SelectItem value="mpesa">
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4" />
                    M-Pesa
                  </div>
                </SelectItem>
                <SelectItem value="Amole">
                  <div className="flex items-center gap-2">
                    <Banknote className="h-4 w-4" />
                    Amole
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {paymentMethod !== 'web' && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Mobile Payment:</strong> You will receive a payment request on your {paymentMethod.toUpperCase()} account. 
                Please complete the payment to confirm your order.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Payment Actions */}
      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Back
        </Button>
        <Button 
          onClick={handlePayment}
          disabled={!isFormValid || isProcessing}
          className="flex-1"
        >
          {isProcessing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Processing...
            </>
          ) : (
            <>
              {paymentMethod === 'web' ? (
                <CreditCard className="h-4 w-4 mr-2" />
              ) : (
                <Smartphone className="h-4 w-4 mr-2" />
              )}
              Pay with {paymentMethod === 'web' ? 'Chapa' : paymentMethod.toUpperCase()}
            </>
          )}
        </Button>
      </div>
    </div>
  );
};