import React, { useCallback, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star, Play, MapPin, Phone, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import heroImage from '@/assets/hotel-hero.jpg';

export const HeroSection = React.memo(() => {
  const [currentFeature, setCurrentFeature] = useState(0);
  
  const features = [
    "Authentic Ethiopian Cuisine",
    "Luxury Accommodation", 
    "24/7 Room Service",
    "Premium Coffee Experience"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Luxury hotel interior" 
          className="w-full h-full object-cover transform scale-105 transition-transform duration-1000"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 z-10 animate-float">
        <Badge variant="secondary" className="bg-white/10 backdrop-blur-sm text-white border-white/20">
          <Star className="w-3 h-3 mr-1 fill-yellow-400" />
          Premium Service
        </Badge>
      </div>
      
      <div className="absolute top-32 right-10 z-10 animate-float-delayed">
        <Badge variant="secondary" className="bg-green-500/20 backdrop-blur-sm text-green-100 border-green-400/30">
          <Clock className="w-3 h-3 mr-1" />
          Open 24/7
        </Badge>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center max-w-6xl">
        {/* Rating Badge */}
        <div className="flex items-center justify-center gap-2 mb-6 animate-fade-in">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span className="text-sm text-white/80">5-Star Luxury Experience</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-slide-up leading-tight">
          Welcome to
          <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 bg-clip-text text-transparent">
            ኤማሬ ሆቴል
          </span>
          <span className="block text-2xl sm:text-3xl md:text-4xl text-white/90 mt-2">
            EMARE HOTEL & RESTAURANT
          </span>
        </h1>

        {/* Dynamic Feature Text */}
        <div className="h-12 sm:h-16 flex items-center justify-center mb-6">
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-medium animate-fade-in text-center px-4">
            {features[currentFeature]}
          </p>
        </div>

        <p className="text-base sm:text-lg md:text-xl text-white/80 mb-8 max-w-3xl mx-auto animate-slide-up-delayed px-4 leading-relaxed">
          Experience authentic Ethiopian hospitality with our exquisite dining, luxury accommodation, 
          and world-class service. Your perfect stay begins here in the heart of Addis Ababa.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-slide-up-delayed px-4">
          <Button 
            size="lg"
            className="group bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
            onClick={useCallback(() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }), [])}
          >
            Explore Our Menu
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
            onClick={useCallback(() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }), [])}
          >
            <Play className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            View Services
          </Button>
        </div>

        {/* Quick Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 animate-slide-up-delayed px-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <MapPin className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Prime Location</h3>
            <p className="text-white/80 text-sm">Bole Atlas Area, Near Airport</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <Phone className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">24/7 Service</h3>
            <p className="text-white/80 text-sm">Always here for you</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <Star className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Premium Quality</h3>
            <p className="text-white/80 text-sm">5-star experience</p>
          </div>
        </div>

        {/* Enhanced Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/20 animate-slide-up-delayed">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">50+</div>
            <div className="text-sm text-white/80">Menu Items</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">24/7</div>
            <div className="text-sm text-white/80">Room Service</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">100%</div>
            <div className="text-sm text-white/80">Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">5★</div>
            <div className="text-sm text-white/80">Luxury Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
});

HeroSection.displayName = 'HeroSection';