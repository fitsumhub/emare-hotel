import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { ReviewSubmission } from '@/components/ReviewSubmission';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Send,
  Star,
  Coffee,
  Utensils,
  Bed,
  Car,
  Wifi,
  Shield,
  Heart,
  Award,
  Users,
  Calendar,
  MessageSquare
} from 'lucide-react';

export function HotelFooter() {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { toast } = useToast();

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubscribing(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "ኤማሬ ሆቴል - Newsletter Subscription",
        description: "አመሰግናለሁ! You've successfully subscribed to our newsletter.",
      });
      setEmail('');
      setIsSubscribing(false);
    }, 1000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-coffee text-injera-cream relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
            
            {/* Hotel Information */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-2 text-gradient-gold">
                  ኤማሬ ሆቴል
                </h3>
                <p className="text-xl font-medium text-injera-cream">EMARE HOTEL & RESTAURANT</p>
                <Badge variant="outline" className="mt-2 border-saba-gold text-saba-gold bg-card/80">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  Premium Ethiopian Hospitality
                </Badge>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-1 text-saba-gold flex-shrink-0" />
                  <div>
                    <p className="font-medium">Addis Ababa, Ethiopia</p>
                    <p className="text-sm text-white/80">Bole Atlas Area, Near Airport</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-saba-gold" />
                  <div>
                    <p className="font-medium">+251 11 123 4567</p>
                    <p className="text-sm text-white/80">24/7 Reception</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-saba-gold" />
                  <div>
                    <p className="font-medium">info@emarehotel.et</p>
                    <p className="text-sm text-white/80">reservations@emarehotel.et</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold mb-4 text-injera-cream">Quick Links</h4>
              <div className="grid grid-cols-1 gap-3">
                <a href="#menu" className="flex items-center gap-2 text-white/90 hover:text-saba-gold transition-colors group">
                  <Utensils className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Ethiopian Cuisine
                </a>
                <a href="#services" className="flex items-center gap-2 text-white/90 hover:text-saba-gold transition-colors group">
                  <Bed className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Hotel Services
                </a>
                <a href="#about" className="flex items-center gap-2 text-white/90 hover:text-saba-gold transition-colors group">
                  <Award className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  About Us
                </a>
                <a href="#contact" className="flex items-center gap-2 text-white/90 hover:text-saba-gold transition-colors group">
                  <Users className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Contact
                </a>
                <a href="/admin" className="flex items-center gap-2 text-white/90 hover:text-saba-gold transition-colors group">
                  <Shield className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Staff Portal
                </a>
              </div>
            </div>

            {/* Business Hours & Amenities */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold mb-4 text-injera-cream">Business Hours</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-saba-gold" />
                  <div>
                    <p className="font-medium">Restaurant</p>
                    <p className="text-sm text-white/80">6:00 AM - 11:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Coffee className="w-5 h-5 text-saba-gold" />
                  <div>
                    <p className="font-medium">Coffee Bar</p>
                    <p className="text-sm text-white/80">24/7 Available</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-saba-gold" />
                  <div>
                    <p className="font-medium">Room Service</p>
                    <p className="text-sm text-white/80">24/7 Available</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <h5 className="font-semibold mb-3 text-injera-cream">Amenities</h5>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-white/10 text-white border-white/20">
                    <Wifi className="w-3 h-3 mr-1" />
                    Free WiFi
                  </Badge>
                  <Badge variant="secondary" className="bg-white/10 text-white border-white/20">
                    <Car className="w-3 h-3 mr-1" />
                    Parking
                  </Badge>
                  <Badge variant="secondary" className="bg-white/10 text-white border-white/20">
                    <Coffee className="w-3 h-3 mr-1" />
                    Ethiopian Coffee
                  </Badge>
                </div>
              </div>
            </div>

            {/* Newsletter & Social */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold mb-4 text-injera-cream">Stay Connected</h4>
              
              {/* Newsletter Signup */}
              <div className="space-y-4">
                <p className="text-injera-cream/90 text-sm">
                  Subscribe to receive special offers and Ethiopian cultural events updates.
                </p>
                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-card/40 border-injera-cream/30 text-injera-cream placeholder:text-injera-cream/60 focus:border-saba-gold"
                    required
                  />
                  <Button 
                    type="submit" 
                    disabled={isSubscribing}
                    className="w-full bg-saba-gold hover:bg-tej-honey text-coffee-dark font-medium shadow-button"
                  >
                    {isSubscribing ? (
                      "Subscribing..."
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Subscribe
                      </>
                    )}
                  </Button>
                </form>
              </div>

              {/* Review Submission */}
              <div className="space-y-4">
                <p className="text-injera-cream/90 text-sm">
                  Share your experience with us and help other guests.
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="w-full border-white/20 text-white hover:bg-saba-gold hover:text-coffee-dark hover:border-saba-gold"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Write a Review
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Share Your Experience</DialogTitle>
                      <DialogDescription>
                        Your feedback helps us improve and helps other guests make informed decisions.
                      </DialogDescription>
                    </DialogHeader>
                    <ReviewSubmission />
                  </DialogContent>
                </Dialog>
              </div>

              {/* Social Media Links */}
              <div className="space-y-4">
                <h5 className="font-semibold text-injera-cream">Follow Us</h5>
                <div className="flex gap-3">
                  <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-saba-gold hover:text-coffee-dark hover:border-saba-gold">
                    <Facebook className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-saba-gold hover:text-coffee-dark hover:border-saba-gold">
                    <Instagram className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-saba-gold hover:text-coffee-dark hover:border-saba-gold">
                    <Twitter className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-saba-gold hover:text-coffee-dark hover:border-saba-gold">
                    <Youtube className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Awards */}
              <div className="space-y-3">
                <h5 className="font-semibold">Recognition</h5>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Award className="w-4 h-4 text-saba-gold" />
                    <span>Best Ethiopian Restaurant 2024</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Heart className="w-4 h-4 text-ethiopian-red" />
                    <span>TripAdvisor Certificate of Excellence</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-white/20" />

        {/* Bottom Footer */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-white/80 text-sm">
                © {currentYear} ኤማሬ ሆቴል (EMARE HOTEL & RESTAURANT). All rights reserved.
              </p>
              <p className="text-white/60 text-xs mt-1">
                Proudly serving authentic Ethiopian hospitality since 2020
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#privacy" className="text-white/80 hover:text-saba-gold transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-white/80 hover:text-saba-gold transition-colors">
                Terms of Service
              </a>
              <a href="#cookies" className="text-white/80 hover:text-saba-gold transition-colors">
                Cookie Policy
              </a>
              <a href="#accessibility" className="text-white/80 hover:text-saba-gold transition-colors">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}