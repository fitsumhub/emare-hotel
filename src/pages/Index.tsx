import React, { useState } from 'react';
import { HotelNavbar } from '@/components/HotelNavbar';
import { HeroSection } from '@/components/HeroSection';
import { MenuSection } from '@/components/MenuSection';
import { ServicesSection } from '@/components/ServicesSection';
import { RoomBooking } from '@/components/RoomBooking';
import { ReviewsSection } from '@/components/ReviewsSection';
import { ImageGallery } from '@/components/ImageGallery';
import { BlogSection } from '@/components/BlogSection';
import { HotelFooter } from '@/components/HotelFooter';
import { CartSidebar } from '@/components/CartSidebar';
import { ContactSection } from '@/components/ContactSection';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { items, addToCart, updateQuantity, removeItem, clearCart, getTotalItems } = useCart();
  const { toast } = useToast();

  const handleCheckout = (orderData: any) => {
    toast({
      title: "Order placed successfully!",
      description: `Your order for ${orderData.location.type} ${orderData.location.number} has been confirmed.`,
    });
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <HotelNavbar
        cartCount={getTotalItems}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <main className="flex-1 space-y-20 md:space-y-28 lg:space-y-32">
        <HeroSection />
        <MenuSection onAddToCart={addToCart} />
        <ServicesSection />
        <RoomBooking />
        <ImageGallery />
        <BlogSection />
        <ReviewsSection />
        <ContactSection />
      </main>

      <HotelFooter />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
};

export default Index;
