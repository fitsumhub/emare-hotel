import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ShoppingCart, Hotel, UtensilsCrossed, BedDouble, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { NotificationCenter } from '@/components/NotificationCenter';

interface HotelNavbarProps {
  cartCount?: number;
  onCartClick?: () => void;
}

export const HotelNavbar: React.FC<HotelNavbarProps> = ({ cartCount = 0, onCartClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { icon: Hotel, label: 'Home', href: '#home' },
    { icon: UtensilsCrossed, label: 'Menu', href: '#menu' },
    { icon: BedDouble, label: 'Rooms', href: '#rooms' },
    { icon: Users, label: 'Services', href: '#services' },
    { icon: Menu, label: 'Admin', href: '/admin' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-card">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-gradient-hero rounded-xl flex items-center justify-center">
            <Hotel className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              Emare Hote
            </h1>
            <p className="text-xs text-muted-foreground">Luxury Hotel Experience</p>
          </div>
        </div>

        {/* Tablet Navigation */}
        <div className="hidden md:flex lg:hidden items-center gap-4">
          {navItems.slice(0, 3).map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center gap-2 text-foreground hover:text-primary transition-colors px-2 py-1 rounded-md hover:bg-accent"
            >
              <item.icon className="h-4 w-4" />
              <span className="text-sm">{item.label}</span>
            </a>
          ))}
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center gap-2 text-foreground hover:text-primary transition-colors px-3 py-2 rounded-md hover:bg-accent"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </a>
          ))}
        </div>

        {/* Cart, Notifications & Mobile Menu */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <NotificationCenter />
          
          <Button
            variant="outline"
            size="icon"
            className="relative"
            onClick={onCartClick}
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
              >
                {cartCount}
              </Badge>
            )}
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <div className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};