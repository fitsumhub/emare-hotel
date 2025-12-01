import React, { useState, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ServiceRequestDialog } from '@/components/ServiceRequestDialog';
import { useStore } from '@/hooks/useStore';
import { useContentManager } from '@/hooks/useContentManager';
import { 
  Car, 
  Utensils, 
  Wifi, 
  Dumbbell, 
  Coffee, 
  Users, 
  Shield, 
  Clock,
  MapPin,
  Sparkles,
  Phone
} from 'lucide-react';

export const ServicesSection = React.memo(() => {
  const [selectedService, setSelectedService] = useState<{id: string, title: string, price: string, category?: string} | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const content = useContentManager();
  const { availableServices } = useStore();
  
  // Enhanced icon mapping for professional service categories
  const categoryIcons = {
    'room-service': Utensils,
    'spa': Sparkles,
    'concierge': Users,
    'laundry': Clock,
    'transportation': Car,
    'dining': Coffee,
    'housekeeping': Shield,
    'maintenance': MapPin,
    'wellness': Dumbbell,
    'business': Wifi,
  };
  
  // Professional StayServe services
  const fallbackServices = useMemo(() => [
    {
      id: '1',
      title: 'Premium Room Service',
      description: 'Authentic Ethiopian cuisine and international dishes delivered to your room',
      icon: Utensils,
      price: 'Free delivery',
      features: ['24/7 Available', 'Ethiopian Specialties', 'Hot Delivery', '15-min Response'],
      popular: true,
      category: 'room-service'
    },
    {
      id: '2',
      title: 'Spa & Wellness',
      description: 'Traditional Ethiopian spa treatments and modern wellness services',
      icon: Sparkles,
      price: '450 ETB/session',
      features: ['Traditional Treatments', 'Professional Therapists', 'Organic Products'],
      popular: true,
      category: 'spa'
    },
    {
      id: '3',
      title: 'Concierge Services',
      description: 'Personal assistance for tours, bookings, and local experiences',
      icon: Users,
      price: 'Complimentary',
      features: ['Local Tours', 'Restaurant Bookings', 'Cultural Experiences'],
      category: 'concierge'
    },
    {
      id: '4',
      title: 'Premium Laundry',
      description: 'Same-day laundry and dry cleaning with eco-friendly methods',
      icon: Clock,
      price: '25 ETB/item',
      features: ['Same Day Service', 'Eco-Friendly', 'Garment Care'],
      category: 'laundry'
    },
    {
      id: '5',
      title: 'Airport Transfer',
      description: 'Luxury transportation to and from Addis Ababa Bole Airport',
      icon: Car,
      price: '350 ETB/trip',
      features: ['Luxury Vehicles', 'Professional Drivers', '24/7 Available'],
      category: 'transportation'
    },
    {
      id: '6',
      title: 'Housekeeping Plus',
      description: 'Enhanced room maintenance and personalized housekeeping',
      icon: Shield,
      price: 'Complimentary',
      features: ['Twice Daily', 'Eco Products', 'Personal Preferences'],
      category: 'housekeeping'
    }
  ], []);

  // Convert store services to display format
  const services = useMemo(() => {
    if (availableServices.length === 0) {
      return fallbackServices;
    }

    return availableServices.map(service => ({
      id: service.id,
      title: service.name,
      description: service.description,
      icon: categoryIcons[service.category] || Users,
      price: `${service.price.toFixed(2)} ETB`,
      features: [
        service.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
        service.duration || 'On Request',
        'Professional Service'
      ],
      popular: service.category === 'room-service' || service.category === 'spa'
    }));
  }, [availableServices, fallbackServices]);

  const handleServiceSelect = useCallback((service: {id: string, title: string, price: string, category?: string}) => {
    setSelectedService(service);
    setIsDialogOpen(true);
  }, []);

  const handleDialogClose = useCallback(() => {
    setIsDialogOpen(false);
  }, []);

  return (
    <section id="services" className="section-shell bg-background">
      <div className="section-inner">
        {/* StayServe Brand Header */}
        <div className="section-header fade-in">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                StayServe
              </h1>
              <p className="text-sm text-muted-foreground">Professional Hotel Services</p>
            </div>
          </div>
          <h2 className="section-title text-gradient-highlands">
            {content.servicesTitle || "Exceptional Services at Your Fingertips"}
          </h2>
          <p className="section-subtitle">
            {content.servicesDescription || "Experience world-class hospitality with our comprehensive suite of professional services, available 24/7 for your comfort and convenience."}
          </p>
        </div>

        <div className="grid-responsive gap-responsive">
          {services.map((service) => (
            <Card key={service.id} className="group professional-card hover-lift relative overflow-hidden fade-in border-2 hover:border-primary/20 transition-all duration-300">
              {service.popular && (
                <div className="absolute top-0 right-0 bg-gradient-hero text-primary-foreground px-3 py-1 rounded-bl-lg text-xs font-semibold">
                  Most Popular
                </div>
              )}
              
              <CardHeader className="text-center pb-4 pt-6">
                <div className="mx-auto w-20 h-20 bg-gradient-hero rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <service.icon className="h-10 w-10 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                <div className="text-lg font-semibold text-primary bg-primary/10 rounded-full px-3 py-1 inline-block">
                  {service.price}
                </div>
              </CardHeader>
              
              <CardContent className="text-center space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                
                <div className="grid grid-cols-2 gap-2">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs bg-background/50 rounded-lg p-2">
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                      <span className="truncate">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  variant="outline" 
                  size="default" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 font-semibold border-2 hover:border-primary"
                  onClick={() => handleServiceSelect({
                    id: service.id,
                    title: service.title,
                    price: service.price,
                    category: service.category
                  })}
                >
                  <Clock className="h-4 w-4 mr-2" />
                  Request Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced CTA Section */}
        <div className="mt-20 relative">
          <div className="bg-gradient-hero rounded-3xl p-12 text-center text-primary-foreground relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20 rounded-3xl" />
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Users className="h-8 w-8" />
                <h3 className="text-3xl font-bold">24/7 StayServe Concierge</h3>
              </div>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Our dedicated Ethiopian hospitality experts are available around the clock 
                to curate unforgettable experiences and fulfill your every need with traditional warmth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" size="lg" className="text-primary font-semibold">
                  <Phone className="h-5 w-5 mr-2" />
                  Call Concierge
                </Button>
                <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  <MapPin className="h-5 w-5 mr-2" />
                  Local Experiences
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ServiceRequestDialog
        isOpen={isDialogOpen}
        onClose={handleDialogClose}
        service={selectedService}
      />
    </section>
  );
});

ServicesSection.displayName = 'ServicesSection';