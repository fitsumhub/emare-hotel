import React, { useState } from 'react';
import { HotelNavbar } from '@/components/HotelNavbar';
import { HeroSection } from '@/components/HeroSection';
import { MenuSection } from '@/components/MenuSection';
import { ServicesSection } from '@/components/ServicesSection';
import { RoomBooking } from '@/components/RoomBooking';
import { ReviewsSection } from '@/components/ReviewsSection';
import { HotelFooter } from '@/components/HotelFooter';
import { CartSidebar } from '@/components/CartSidebar';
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
    <div className="min-h-screen bg-background">
      <HotelNavbar 
        cartCount={getTotalItems} 
        onCartClick={() => setIsCartOpen(true)} 
      />
      
      <main>
        <HeroSection />
        <MenuSection onAddToCart={addToCart} />
        <ServicesSection />
        <RoomBooking />
        <ReviewsSection />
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
