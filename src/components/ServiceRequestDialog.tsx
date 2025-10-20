import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { useServices } from '@/hooks/useServices';
import { useStore } from '@/hooks/useStore';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Coffee, Utensils, Clock, CreditCard } from 'lucide-react';

declare global {
  interface Window {
    ChapaCheckout: any;
  }
}

interface ServiceRequestDialogProps {
  isOpen: boolean;
  onClose: () => void;
  service: {
    id: string;
    title: string;
    price: string;
    category?: string;
  } | null;
}

export const ServiceRequestDialog: React.FC<ServiceRequestDialogProps> = ({
  isOpen,
  onClose,
  service
}) => {
  const [customerName, setCustomerName] = useState('');
  const [locationType, setLocationType] = useState<'room' | 'table'>('table');
  const [roomNumber, setRoomNumber] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  
  const { addServiceRequest } = useServices();
  const { services } = useStore();
  const { toast } = useToast();

  // Find the service definition from store for accurate pricing
  const serviceDefinition = services.find(s => s.id === service?.id);
  const servicePriceAmount = serviceDefinition?.price || 0;
  const deliveryFee = locationType === 'room' ? 5 : 0;
  const totalAmount = servicePriceAmount + deliveryFee;
  const servicePrice = `${servicePriceAmount.toFixed(2)} ETB`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!customerName.trim()) {
      toast({
        title: "Name required",
        description: "Please enter your name",
        variant: "destructive"
      });
      return;
    }

    if (!email.trim()) {
      toast({
        title: "Email required",
        description: "Please enter your email address",
        variant: "destructive"
      });
      return;
    }

    if (!phone.trim()) {
      toast({
        title: "Phone required",
        description: "Please enter your phone number",
        variant: "destructive"
      });
      return;
    }

    if (locationType === 'room' && !roomNumber.trim()) {
      toast({
        title: "Room number required",
        description: "Please enter your room number",
        variant: "destructive"
      });
      return;
    }

    if (locationType === 'table' && !tableNumber.trim()) {
      toast({
        title: "Table number required",
        description: "Please enter your table number",
        variant: "destructive"
      });
      return;
    }

    setShowPayment(true);
  };

  const handlePayment = async () => {
    setIsSubmitting(true);

    try {
      const paymentData = {
        firstName: customerName.trim().split(' ')[0],
        lastName: customerName.trim().split(' ').slice(1).join(' ') || customerName.trim(),
        email: email.trim(),
        phoneNumber: phone.trim(),
        amount: totalAmount,
        currency: 'ETB',
        callbackUrl: `${window.location.origin}/payment-callback`,
        returnUrl: `${window.location.origin}/payment-success`,
      };

      await ChapaService.initializePayment(paymentData);
      
      // If we reach here, payment was successful
      try {
        const request = addServiceRequest({
          serviceId: service!.id,
          serviceName: service!.title,
          customerName: customerName.trim(),
          roomNumber: locationType === 'room' ? roomNumber.trim() : undefined,
          tableNumber: locationType === 'table' ? tableNumber.trim() : undefined,
          notes: notes.trim() || undefined,
          price: `${totalAmount.toFixed(2)} ETB`
        });

        toast({
          title: "Payment & Service Request Successful!",
          description: `Your ${service!.title} request has been confirmed. Request ID: ${request.id.slice(-4)}`,
        });

        // Reset form
        setCustomerName('');
        setEmail('');
        setPhone('');
        setRoomNumber('');
        setTableNumber('');
        setNotes('');
        setLocationType('table');
        setShowPayment(false);
        onClose();
      } catch (error) {
        toast({
          title: "Error",
          description: "Payment successful but failed to create service request. Please contact support.",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Payment failed:', error);
      toast({
        title: "Payment Failed",
        description: "Your payment could not be processed. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  if (!service) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-hero rounded-xl flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <DialogTitle className="text-xl">StayServe Request</DialogTitle>
              <p className="text-sm text-muted-foreground">Professional Service Booking</p>
            </div>
          </div>
          <DialogDescription className="bg-primary/5 rounded-lg p-3 border border-primary/20">
            <div className="flex items-center justify-between">
              <span><strong>{service.title}</strong> - Premium Service</span>
              <Badge variant="secondary">{servicePrice}</Badge>
            </div>
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="customerName" className="text-base font-semibold">Guest Name *</Label>
            <Input
              id="customerName"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter your full name"
              className="h-11"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <Label htmlFor="email" className="text-base font-semibold">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="h-11"
                required
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="phone" className="text-base font-semibold">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+251912345678"
                className="h-11"
                required
              />
            </div>
          </div>

          <div className="space-y-4">
            <Label className="text-base font-semibold">Service Location *</Label>
            <RadioGroup value={locationType} onValueChange={(value) => setLocationType(value as 'room' | 'table')}>
              <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-primary/5 transition-colors">
                <RadioGroupItem value="table" id="table" />
                <Label htmlFor="table" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Coffee className="h-4 w-4 text-primary" />
                  <div>
                    <span className="font-medium">Restaurant/Dining Area</span>
                    <p className="text-xs text-muted-foreground">Service at your table</p>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-primary/5 transition-colors">
                <RadioGroupItem value="room" id="room" />
                <Label htmlFor="room" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Utensils className="h-4 w-4 text-primary" />
                  <div>
                    <span className="font-medium">Room Service</span>
                    <p className="text-xs text-muted-foreground">Delivered to your room (+5 ETB)</p>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {locationType === 'room' ? (
            <div className="space-y-2">
              <Label htmlFor="roomNumber" className="text-base font-semibold">Room Number *</Label>
              <Input
                id="roomNumber"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                placeholder="e.g., 101, 205, Executive Suite 3"
                className="h-11"
                required
              />
            </div>
          ) : (
            <div className="space-y-2">
              <Label htmlFor="tableNumber" className="text-base font-semibold">Table Number *</Label>
              <Input
                id="tableNumber"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                placeholder="e.g., 1, 15, A3, Terrace 5"
                className="h-11"
                required
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-base font-semibold">Special Instructions (Optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any dietary restrictions, timing preferences, special requests..."
              rows={3}
              className="resize-none"
            />
          </div>

          {/* Payment Summary */}
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-4 border border-primary/20">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm">Service Price</span>
                <span className="font-semibold">{servicePriceAmount.toFixed(2)} ETB</span>
              </div>
              {locationType === 'room' && (
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span>Room Service Fee</span>
                  <span>+{deliveryFee.toFixed(2)} ETB</span>
                </div>
              )}
              <div className="border-t border-primary/20 pt-2 mt-2">
                <div className="flex justify-between items-center font-bold">
                  <span>Total Amount</span>
                  <span className="text-lg text-primary">{totalAmount.toFixed(2)} ETB</span>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-3">
            <Button type="button" variant="outline" onClick={handleClose} disabled={isSubmitting} className="flex-1">
              Cancel
            </Button>
            {!showPayment ? (
              <Button type="submit" disabled={isSubmitting} className="flex-1 bg-gradient-hero font-semibold">
                <CreditCard className="h-4 w-4 mr-2" />
                Proceed to Payment
              </Button>
            ) : (
              <Button 
                type="button" 
                onClick={handlePayment} 
                disabled={isSubmitting} 
                className="flex-1 bg-gradient-hero font-semibold"
              >
                {isSubmitting ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Pay {totalAmount.toFixed(2)} ETB
                  </>
                )}
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};