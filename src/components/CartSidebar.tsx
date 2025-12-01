import React, { useState, useCallback, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { LocationSelection } from '@/components/LocationSelection';
import { ChapaPayment } from '@/components/ChapaPayment';
import { useContentManager } from '@/hooks/useContentManager';
import { ChapaService } from '@/lib/chapaService';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: (orderData: any) => void;
}

export const CartSidebar = React.memo<CartSidebarProps>(({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}) => {
  const [step, setStep] = useState<'cart' | 'location' | 'payment'>('cart');
  const [location, setLocation] = useState<{
    type: 'table' | 'room';
    number: string;
    deliveryFee: number;
  } | null>(null);

  const content = useContentManager();
  
  const calculations = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const serviceFee = subtotal * (content.serviceFeePercentage / 100);
    const deliveryFee = location?.deliveryFee || 0;
    const total = subtotal + serviceFee + deliveryFee;
    
    return { subtotal, itemCount, serviceFee, deliveryFee, total };
  }, [items, content.serviceFeePercentage, location?.deliveryFee]);

  const { subtotal, itemCount, serviceFee, deliveryFee, total } = calculations;

  const handleLocationSelect = useCallback((selectedLocation: typeof location) => {
    setLocation(selectedLocation);
    setStep('payment');
  }, []);

  const handlePayment = useCallback(async (paymentData: any) => {
    try {
      // Use the ChapaService for payment
      await ChapaService.initializePayment({
        firstName: paymentData.firstName,
        lastName: paymentData.lastName,
        email: paymentData.email,
        phoneNumber: paymentData.phoneNumber,
        amount: total,
        currency: 'ETB',
        callbackUrl: '/payment-callback',
        returnUrl: '/payment-success',
      });
      
      // Complete the order
      onCheckout({
        items,
        location,
        subtotal,
        serviceFee,
        deliveryFee,
        total,
        paymentData
      });
      
      setStep('cart');
      setLocation(null);
    } catch (error) {
      console.error('Payment error:', error);
    }
  }, [items, location, subtotal, serviceFee, deliveryFee, total, onCheckout]);

  const handleClose = useCallback(() => {
    setStep('cart');
    setLocation(null);
    onClose();
  }, [onClose]);

  return (
    <Sheet open={isOpen} onOpenChange={handleClose}>
      <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto glass-effect border-l border-border/60">
        <SheetHeader className="space-y-2">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            {step === 'cart' && 'Your Choices'}
            {step === 'location' && 'Select Location'}
            {step === 'payment' && 'Payment'}
            {itemCount > 0 && step === 'cart' && (
              <Badge variant="secondary">{itemCount} item{itemCount !== 1 ? 's' : ''}</Badge>
            )}
          </SheetTitle>
          <SheetDescription>
            Review your order, choose where to serve, and complete secure payment.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col h-full py-4 space-y-4">
          {step === 'location' && (
            <LocationSelection
              onLocationSelect={handleLocationSelect}
              onCancel={() => setStep('cart')}
            />
          )}

          {step === 'payment' && location && (
            <ChapaPayment
              items={items}
              location={location}
              subtotal={subtotal}
              onPayment={handlePayment}
              onBack={() => setStep('location')}
            />
          )}

          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No choices yet</h3>
                    <p className="text-muted-foreground">Add some delicious items to your selection!</p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Cart Items */}
                  <div className="flex-1 overflow-y-auto py-4">
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 card-responsive">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg"
                            loading="lazy"
                          />
                          
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium truncate">{item.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {item.price.toFixed(2)} {content.currency} each
                            </p>
                            
                            <div className="flex items-center gap-2 mt-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              
                              <span className="w-8 text-center font-medium">{item.quantity}</span>
                              
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="font-semibold">
                              {(item.price * item.quantity).toFixed(2)} {content.currency}
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onRemoveItem(item.id)}
                              className="text-destructive hover:text-destructive h-8 w-8 p-0 mt-1"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="border-t border-border pt-4">
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span>Subtotal</span>
                        <span>{subtotal.toFixed(2)} {content.currency}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Service Fee ({content.serviceFeePercentage}%)</span>
                        <span>{serviceFee.toFixed(2)} {content.currency}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span>{(subtotal + serviceFee).toFixed(2)} {content.currency}</span>
                      </div>
                    </div>

                    <Button 
                      variant="hero" 
                      size="lg" 
                      className="w-full"
                      onClick={() => setStep('location')}
                    >
                      Proceed to Checkout
                    </Button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
});

CartSidebar.displayName = 'CartSidebar';