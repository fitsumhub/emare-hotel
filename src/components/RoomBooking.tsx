import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Calendar as CalendarIcon, Users, Bed, Wifi, Car, Coffee, Star, CheckCircle, Clock, MapPin, Phone, Mail } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { ChapaService } from '@/lib/chapaService';

interface Room {
  id: string;
  name: string;
  type: 'standard' | 'deluxe' | 'suite';
  price: number;
  capacity: number;
  amenities: string[];
  image: string;
  rating: number;
  available: boolean;
}

interface BookingData {
  checkIn: Date | undefined;
  checkOut: Date | undefined;
  guests: number;
  roomType: string;
  specialRequests: string;
  customerInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
}

const rooms: Room[] = [
  {
    id: '1',
    name: 'Standard Room',
    type: 'standard',
    price: 1200,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'TV'],
    image: '/api/placeholder/400/300',
    rating: 4.5,
    available: true
  },
  {
    id: '2',
    name: 'Deluxe Room',
    type: 'deluxe',
    price: 1800,
    capacity: 3,
    amenities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Balcony'],
    image: '/api/placeholder/400/300',
    rating: 4.8,
    available: true
  },
  {
    id: '3',
    name: 'Executive Suite',
    type: 'suite',
    price: 2500,
    capacity: 4,
    amenities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Balcony', 'Kitchenette', 'Living Area'],
    image: '/api/placeholder/400/300',
    rating: 5.0,
    available: true
  }
];

const initialBookingData: BookingData = {
    checkIn: undefined,
    checkOut: undefined,
    guests: 1,
    roomType: '',
    specialRequests: '',
    customerInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: ''
    }
};

export const RoomBooking: React.FC = () => {
  const [bookingData, setBookingData] = useState<BookingData>(initialBookingData);

  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [detailsRoom, setDetailsRoom] = useState<Room | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [showCalendar, setShowCalendar] = useState<'checkIn' | 'checkOut' | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const { toast } = useToast();

  const staySummary = useMemo(() => {
    if (!bookingData.checkIn || !bookingData.checkOut || !selectedRoom) return null;
    const nights = Math.ceil(
      (bookingData.checkOut.getTime() - bookingData.checkIn.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (nights <= 0) return null;
    const totalPrice = selectedRoom.price * nights;
    return { nights, totalPrice };
  }, [bookingData.checkIn, bookingData.checkOut, selectedRoom]);

  const handleBooking = async () => {
    // Validate required fields
    if (!bookingData.checkIn || !bookingData.checkOut || !selectedRoom) {
      toast({
        title: "Missing Information",
        description: "Please select check-in date, check-out date, and room type.",
        variant: "destructive",
      });
      return;
    }

    if (!bookingData.customerInfo.firstName || !bookingData.customerInfo.lastName || 
        !bookingData.customerInfo.email || !bookingData.customerInfo.phone) {
      toast({
        title: "Missing Customer Information",
        description: "Please fill in all customer details.",
        variant: "destructive",
      });
      return;
    }

    setIsBooking(true);

    try {
      // Calculate total price
      const nights = Math.ceil((bookingData.checkOut.getTime() - bookingData.checkIn.getTime()) / (1000 * 60 * 60 * 24));
      const totalPrice = selectedRoom.price * nights;

      // Create booking object
      const booking = {
        id: `booking-${Date.now()}`,
        ...bookingData,
        selectedRoom,
        totalPrice,
        nights,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      // Store booking in localStorage
      const existingBookings = JSON.parse(localStorage.getItem('hotelBookings') || '[]');
      existingBookings.push(booking);
      localStorage.setItem('hotelBookings', JSON.stringify(existingBookings));

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      toast({
        title: "Booking Request Submitted!",
        description: `Your booking request for ${selectedRoom.name} has been submitted. We will contact you shortly to confirm your reservation.`,
      });

      setIsBookingSuccess(true);
      
      // Reset form
      setBookingData({
        checkIn: undefined,
        checkOut: undefined,
        guests: 1,
        roomType: '',
        specialRequests: '',
        customerInfo: {
          firstName: '',
          lastName: '',
          email: '',
          phone: ''
        }
      });
      setSelectedRoom(null);

    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "Unable to submit booking request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsBooking(false);
    }
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi': return <Wifi className="h-4 w-4" />;
      case 'parking': return <Car className="h-4 w-4" />;
      case 'coffee': return <Coffee className="h-4 w-4" />;
      default: return <Star className="h-4 w-4" />;
    }
  };

  const handleBookingAndPay = async () => {
    if (!staySummary || !selectedRoom || !bookingData.checkIn || !bookingData.checkOut) {
      toast({
        title: 'Complete your stay details first',
        description: 'Please select a room and valid check-in and check-out dates.',
        variant: 'destructive',
      });
      return;
    }

    const { firstName, lastName, email, phone } = bookingData.customerInfo;
    if (!firstName || !lastName || !email || !phone) {
      toast({
        title: 'Customer details required',
        description: 'Please fill in your name, email, and phone number before payment.',
        variant: 'destructive',
      });
      return;
    }

    try {
      setIsPaying(true);
      await ChapaService.initializePayment({
        firstName,
        lastName,
        email,
        phoneNumber: phone,
        amount: staySummary.totalPrice,
        currency: 'ETB',
        callbackUrl: '/payment-callback',
        returnUrl: '/payment-success',
        metadata: {
          type: 'room_booking',
          roomId: selectedRoom.id,
          roomName: selectedRoom.name,
          checkIn: bookingData.checkIn.toISOString(),
          checkOut: bookingData.checkOut.toISOString(),
          guests: bookingData.guests,
        },
      });
    } catch (error) {
      console.error('Room payment error:', error);
      toast({
        title: 'Payment failed or cancelled',
        description: 'We could not complete your payment. You can try again or submit a booking request.',
        variant: 'destructive',
      });
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <section id="rooms" className="section-shell bg-gradient-to-b from-muted/30 to-background">
      <div className="section-inner">
        <div className="section-header fade-in">
          <h2 className="section-title bg-gradient-highlands bg-clip-text text-transparent">
            Book Your Stay
          </h2>
          <p className="section-subtitle">
            Experience luxury accommodation in the heart of Addis Ababa
          </p>
        </div>

        <div className="grid-responsive-2 gap-responsive items-start">
          {/* Booking Form */}
          <Card className="h-fit professional-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" />
                Reservation Details
              </CardTitle>
              <CardDescription>
                Fill in your booking preferences
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Check-in/Check-out Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="checkIn">Check-in Date</Label>
                  <Popover open={showCalendar === 'checkIn'} onOpenChange={(open) => setShowCalendar(open ? 'checkIn' : null)}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !bookingData.checkIn && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {bookingData.checkIn ? format(bookingData.checkIn, "PPP") : "Select date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={bookingData.checkIn}
                        onSelect={(date) => {
                          setBookingData(prev => ({ ...prev, checkIn: date }));
                          setShowCalendar(null);
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="checkOut">Check-out Date</Label>
                  <Popover open={showCalendar === 'checkOut'} onOpenChange={(open) => setShowCalendar(open ? 'checkOut' : null)}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !bookingData.checkOut && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {bookingData.checkOut ? format(bookingData.checkOut, "PPP") : "Select date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={bookingData.checkOut}
                        onSelect={(date) => {
                          setBookingData(prev => ({ ...prev, checkOut: date }));
                          setShowCalendar(null);
                        }}
                        disabled={(date) => date <= (bookingData.checkIn || new Date())}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {/* Guests and Room Type */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="guests">Number of Guests</Label>
                  <Select value={bookingData.guests.toString()} onValueChange={(value) => setBookingData(prev => ({ ...prev, guests: parseInt(value) }))}>
                    <SelectTrigger>
                      <Users className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <SelectItem key={num} value={num.toString()}>{num} Guest{num > 1 ? 's' : ''}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="roomType">Room Type</Label>
                  <Select
                    value={bookingData.roomType}
                    onValueChange={(value) => {
                      setBookingData(prev => ({ ...prev, roomType: value }));
                      const matchedRoom = rooms.find(room => room.type === value);
                      if (matchedRoom) {
                        setSelectedRoom(matchedRoom);
                      }
                    }}
                  >
                    <SelectTrigger>
                      <Bed className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Select room type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard Room</SelectItem>
                      <SelectItem value="deluxe">Deluxe Room</SelectItem>
                      <SelectItem value="suite">Executive Suite</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Stay Summary */}
              {staySummary && (
                <div className="rounded-xl border border-border/70 bg-muted/40 p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Stay summary</p>
                    <p className="font-semibold">
                      {staySummary.nights} night{staySummary.nights !== 1 ? 's' : ''} in{' '}
                      {selectedRoom?.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Estimated total</p>
                    <p className="text-xl font-bold text-primary">
                      {staySummary.totalPrice.toFixed(2)} ETB
                    </p>
                  </div>
                </div>
              )}

              {/* Special Requests */}
              <div className="space-y-2">
                <Label htmlFor="specialRequests">Special Requests</Label>
                <Textarea
                  id="specialRequests"
                  placeholder="Any special requirements or requests..."
                  value={bookingData.specialRequests}
                  onChange={(e) => setBookingData(prev => ({ ...prev, specialRequests: e.target.value }))}
                  rows={3}
                />
              </div>

              {/* Customer Information */}
              <div className="space-y-4">
                <h4 className="font-semibold text-lg">Contact Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      placeholder="Enter first name"
                      value={bookingData.customerInfo.firstName}
                      onChange={(e) => setBookingData(prev => ({ 
                        ...prev, 
                        customerInfo: { ...prev.customerInfo, firstName: e.target.value }
                      }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      placeholder="Enter last name"
                      value={bookingData.customerInfo.lastName}
                      onChange={(e) => setBookingData(prev => ({ 
                        ...prev, 
                        customerInfo: { ...prev.customerInfo, lastName: e.target.value }
                      }))}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter email address"
                      value={bookingData.customerInfo.email}
                      onChange={(e) => setBookingData(prev => ({ 
                        ...prev, 
                        customerInfo: { ...prev.customerInfo, email: e.target.value }
                      }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter phone number"
                      value={bookingData.customerInfo.phone}
                      onChange={(e) => setBookingData(prev => ({ 
                        ...prev, 
                        customerInfo: { ...prev.customerInfo, phone: e.target.value }
                      }))}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button 
                  onClick={handleBooking}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  disabled={!bookingData.checkIn || !bookingData.checkOut || !bookingData.roomType || isBooking}
                >
                  {isBooking ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing Booking...
                    </>
                  ) : (
                    'Submit Booking Request'
                  )}
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleBookingAndPay}
                  disabled={!staySummary || isPaying}
                >
                  {isPaying ? 'Opening Payment...' : 'Pay Now with Chapa'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Available Rooms */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold">Available Rooms</h3>
              <p className="text-sm text-muted-foreground">
                Select a room to see details and pricing.
              </p>
            </div>
            
            {rooms.map((room) => (
              <Card
                key={room.id}
                className={`cursor-pointer professional-card border-2 transition-all duration-200 ${
                selectedRoom?.id === room.id 
                  ? 'ring-2 ring-primary shadow-luxury' 
                  : 'hover:border-primary/30'
              }`}
                onClick={() => {
                  setSelectedRoom(room);
                  setBookingData(prev => ({
                    ...prev,
                    roomType: room.type,
                  }));
                }}
              >
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <img 
                      src={room.image} 
                      alt={room.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-lg">{room.name}</h4>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm">{room.rating}</span>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {room.capacity} guests
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">
                            {room.price} ETB
                          </div>
                          <div className="text-sm text-muted-foreground">per night</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {room.amenities.map((amenity) => (
                          <div key={amenity} className="flex items-center gap-1 text-xs text-muted-foreground">
                            {getAmenityIcon(amenity)}
                            <span>{amenity}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <Badge variant={room.available ? "default" : "destructive"}>
                          {room.available ? "Available" : "Unavailable"}
                        </Badge>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDetailsRoom(room);
                            setIsDetailsOpen(true);
                          }}
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Room Details Dialog */}
        <Dialog
          open={isDetailsOpen && !!detailsRoom}
          onOpenChange={(open) => {
            setIsDetailsOpen(open);
            if (!open) {
              setDetailsRoom(null);
            }
          }}
        >
          <DialogContent className="max-w-2xl md:max-w-3xl">
            {detailsRoom && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center justify-between gap-4">
                    <span>{detailsRoom.name}</span>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{detailsRoom.rating}</span>
                    </Badge>
                  </DialogTitle>
                  <DialogDescription>
                    A closer look at this room&apos;s features, amenities, and pricing.
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  <div className="overflow-hidden rounded-xl">
                    <img
                      src={detailsRoom.image}
                      alt={detailsRoom.name}
                      className="w-full h-64 object-cover"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <h4 className="font-semibold">Room Overview</h4>
                      <p className="text-sm text-muted-foreground">
                        Enjoy a{" "}
                        {detailsRoom.type === 'standard'
                          ? 'comfortable standard room ideal for short stays and business trips.'
                          : detailsRoom.type === 'deluxe'
                          ? 'spacious deluxe room with additional seating and balcony access.'
                          : 'luxurious executive suite with separate living area and premium amenities.'}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">
                          {detailsRoom.capacity} guest{detailsRoom.capacity > 1 ? 's' : ''}
                        </Badge>
                        <Badge variant="secondary">
                          {detailsRoom.type === 'suite'
                            ? 'King bed'
                            : detailsRoom.type === 'deluxe'
                            ? 'Queen bed'
                            : 'Double bed'}
                        </Badge>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold">Pricing</h4>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-primary">
                          {detailsRoom.price} ETB
                        </span>
                        <span className="text-sm text-muted-foreground">per night</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Taxes and additional services (spa, transport, etc.) are calculated
                        separately at check-in.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Amenities</h4>
                    <div className="flex flex-wrap gap-2">
                      {detailsRoom.amenities.map((amenity) => (
                        <div
                          key={amenity}
                          className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-3 py-1 text-xs text-muted-foreground"
                        >
                          {getAmenityIcon(amenity)}
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-end">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsDetailsOpen(false);
                        setDetailsRoom(null);
                      }}
                    >
                      Close
                    </Button>
                    <Button
                      onClick={() => {
                        if (detailsRoom) {
                          setSelectedRoom(detailsRoom);
                          setBookingData((prev) => ({
                            ...prev,
                            roomType: detailsRoom.type,
                          }));
                          setIsDetailsOpen(false);
                          setDetailsRoom(null);
                          document
                            .getElementById('rooms')
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                    >
                      Select This Room
                    </Button>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Success Dialog */}
        <Dialog open={isBookingSuccess} onOpenChange={setIsBookingSuccess}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-green-500" />
                Booking Request Submitted!
              </DialogTitle>
              <DialogDescription>
                Your booking request has been successfully submitted. We will contact you shortly to confirm your reservation.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">What happens next?</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• We'll review your booking request</li>
                  <li>• Our team will contact you within 24 hours</li>
                  <li>• We'll confirm availability and pricing</li>
                  <li>• You'll receive a confirmation email</li>
                </ul>
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={() => setIsBookingSuccess(false)}
                  className="flex-1"
                >
                  Close
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => {
                    setIsBookingSuccess(false);
                    setBookingData(initialBookingData);
                    setSelectedRoom(null);
                    document
                      .getElementById('rooms')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="flex-1"
                >
                  New Booking
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default RoomBooking;
