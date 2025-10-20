import React, { useState, useEffect } from 'react';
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

export const RoomBooking: React.FC = () => {
  const [bookingData, setBookingData] = useState<BookingData>({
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

  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [showCalendar, setShowCalendar] = useState<'checkIn' | 'checkOut' | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);
  const { toast } = useToast();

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

  return (
    <section id="booking" className="py-16 sm:py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Book Your Stay
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Experience luxury accommodation in the heart of Addis Ababa
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Booking Form */}
          <Card className="h-fit">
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
                  <Select value={bookingData.roomType} onValueChange={(value) => setBookingData(prev => ({ ...prev, roomType: value }))}>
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
            </CardContent>
          </Card>

          {/* Available Rooms */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Available Rooms</h3>
            
            {rooms.map((room) => (
              <Card key={room.id} className={`cursor-pointer transition-all duration-200 ${
                selectedRoom?.id === room.id 
                  ? 'ring-2 ring-blue-500 shadow-lg' 
                  : 'hover:shadow-md'
              }`} onClick={() => setSelectedRoom(room)}>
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
                        <Button size="sm" variant="outline">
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
                    // Scroll to top of booking section
                    document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' });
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
