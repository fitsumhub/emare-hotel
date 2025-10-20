import { useState, useEffect } from 'react';

interface ContentData {
  // Hero Section
  heroTitle: string;
  heroSubtitle: string;
  heroButtonText: string;
  
  // Menu Section
  menuTitle: string;
  menuDescription: string;
  
  // Services Section
  servicesTitle: string;
  servicesDescription: string;
  
  // Pricing
  serviceFeePercentage: number;
  deliveryFee: number;
  currency: string;
  
  // General
  hotelName: string;
  contactEmail: string;
  contactPhone: string;
}

const defaultContent: ContentData = {
  heroTitle: "እንኳን ወደ እማሬ ሆቴል እና ሬስቶራንት በደህና መጡ",
  heroSubtitle: "ባህላዊ የኢትዮጵያ አገልግሎት እና ምግብ ይለማመዱ - Experience Authentic Ethiopian Hospitality & Cuisine",
  heroButtonText: "የምግብ ዝርዝር ይመልከቱ",
  menuTitle: "የኢትዮጵያ ባህላዊ ምግቦች",
  menuDescription: "በትክክለኛ የኢትዮጵያ ባህል እና ጣዕም የተዘጋጁ ምግቦች - Authentic Ethiopian dishes prepared with traditional recipes and spices",
  servicesTitle: "የባህል አገልግሎቶች",
  servicesDescription: "በኢትዮጵያ ባህላዊ እንግዳ ተቀባይነት የተሞላ አገልግሎት ይለማመዱ። ከቡና ሥነ ስርዓት እስከ ባህላዊ ምግብ አዘገጃጀት ሁሉንም ማግኘት ይችላሉ። Experience the warmth of Ethiopian hospitality with our cultural services including traditional coffee ceremonies and authentic cuisine.",
  serviceFeePercentage: 10,
  deliveryFee: 15,
  currency: "ብር",
  hotelName: "እማሬ ሆቴል እና ሬስቶራንት - EMARE ETHIOPIAN HOTEL & RESTAURANT",
  contactEmail: "info@emareethiopian.com",
  contactPhone: "+251-911-123456"
};

export const useContentManager = () => {
  const [content, setContent] = useState<ContentData>(defaultContent);

  useEffect(() => {
    // Load content from localStorage on mount
    const savedContent = localStorage.getItem('hotelContent');
    if (savedContent) {
      try {
        setContent(JSON.parse(savedContent));
      } catch (error) {
        console.error('Error loading content:', error);
      }
    }

    // Listen for content updates
    const handleContentUpdate = (event: CustomEvent<ContentData>) => {
      setContent(event.detail);
    };

    window.addEventListener('contentUpdated', handleContentUpdate as EventListener);

    return () => {
      window.removeEventListener('contentUpdated', handleContentUpdate as EventListener);
    };
  }, []);

  return content;
};