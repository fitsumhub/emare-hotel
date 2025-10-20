import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Save, Type, DollarSign, Image, Globe } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
  heroTitle: "Welcome to EMARE HOTEL AND RESTURANT",
  heroSubtitle: "Experience luxury dining and exceptional service",
  heroButtonText: "Explore Menu",
  menuTitle: "Our Menu",
  menuDescription: "Delicious dishes crafted with care",
  servicesTitle: "Premium Services",
  servicesDescription: "Experience world-class hospitality with our comprehensive range of services designed to make your stay exceptional and memorable.",
  serviceFeePercentage: 10,
  deliveryFee: 5,
  currency: "ETB",
  hotelName: "EMARE HOTEL AND RESTURANT",
  contactEmail: "info@emarehotel.com",
  contactPhone: "+251-911-123456"
};

export const ContentManager: React.FC = () => {
  const [content, setContent] = useState<ContentData>(defaultContent);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem('hotelContent');
    if (savedContent) {
      try {
        setContent(JSON.parse(savedContent));
      } catch (error) {
        console.error('Error loading content:', error);
      }
    }
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Save to localStorage
      localStorage.setItem('hotelContent', JSON.stringify(content));
      
      // Trigger a custom event to notify other components
      window.dispatchEvent(new CustomEvent('contentUpdated', { detail: content }));
      
      toast({
        title: "Content saved successfully!",
        description: "All changes have been applied to the website.",
      });
    } catch (error) {
      toast({
        title: "Error saving content",
        description: "Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };

  const updateContent = (key: keyof ContentData, value: string | number) => {
    setContent(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Content Management</h2>
          <p className="text-muted-foreground">
            Manage all frontend text and settings
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving}>
          <Save className="h-4 w-4 mr-2" />
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">
            <Globe className="h-4 w-4 mr-2" />
            General
          </TabsTrigger>
          <TabsTrigger value="content">
            <Type className="h-4 w-4 mr-2" />
            Content
          </TabsTrigger>
          <TabsTrigger value="pricing">
            <DollarSign className="h-4 w-4 mr-2" />
            Pricing
          </TabsTrigger>
          <TabsTrigger value="media">
            <Image className="h-4 w-4 mr-2" />
            Media
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>
                Basic hotel information and contact details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hotelName">Hotel Name</Label>
                <Input
                  id="hotelName"
                  value={content.hotelName}
                  onChange={(e) => updateContent('hotelName', e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contactEmail">Contact Email</Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    value={content.contactEmail}
                    onChange={(e) => updateContent('contactEmail', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactPhone">Contact Phone</Label>
                  <Input
                    id="contactPhone"
                    value={content.contactPhone}
                    onChange={(e) => updateContent('contactPhone', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Hero Section</CardTitle>
              <CardDescription>
                Main landing page content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="heroTitle">Hero Title</Label>
                <Input
                  id="heroTitle"
                  value={content.heroTitle}
                  onChange={(e) => updateContent('heroTitle', e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="heroSubtitle">Hero Subtitle</Label>
                <Textarea
                  id="heroSubtitle"
                  value={content.heroSubtitle}
                  onChange={(e) => updateContent('heroSubtitle', e.target.value)}
                  rows={2}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="heroButtonText">Button Text</Label>
                <Input
                  id="heroButtonText"
                  value={content.heroButtonText}
                  onChange={(e) => updateContent('heroButtonText', e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Menu Section</CardTitle>
              <CardDescription>
                Menu page content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="menuTitle">Menu Title</Label>
                <Input
                  id="menuTitle"
                  value={content.menuTitle}
                  onChange={(e) => updateContent('menuTitle', e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="menuDescription">Menu Description</Label>
                <Textarea
                  id="menuDescription"
                  value={content.menuDescription}
                  onChange={(e) => updateContent('menuDescription', e.target.value)}
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Services Section</CardTitle>
              <CardDescription>
                Services page content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="servicesTitle">Services Title</Label>
                <Input
                  id="servicesTitle"
                  value={content.servicesTitle}
                  onChange={(e) => updateContent('servicesTitle', e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="servicesDescription">Services Description</Label>
                <Textarea
                  id="servicesDescription"
                  value={content.servicesDescription}
                  onChange={(e) => updateContent('servicesDescription', e.target.value)}
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pricing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pricing Settings</CardTitle>
              <CardDescription>
                Configure fees and currency settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="serviceFeePercentage">
                    Service Fee (%)
                    <Badge variant="secondary" className="ml-2">
                      {content.serviceFeePercentage}%
                    </Badge>
                  </Label>
                  <Input
                    id="serviceFeePercentage"
                    type="number"
                    min="0"
                    max="50"
                    value={content.serviceFeePercentage}
                    onChange={(e) => updateContent('serviceFeePercentage', Number(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="deliveryFee">
                    Room Delivery Fee
                    <Badge variant="secondary" className="ml-2">
                      {content.deliveryFee} {content.currency}
                    </Badge>
                  </Label>
                  <Input
                    id="deliveryFee"
                    type="number"
                    min="0"
                    value={content.deliveryFee}
                    onChange={(e) => updateContent('deliveryFee', Number(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Input
                    id="currency"
                    value={content.currency}
                    onChange={(e) => updateContent('currency', e.target.value)}
                    placeholder="ETB"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="media" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Media Management</CardTitle>
              <CardDescription>
                Coming soon - Upload and manage images
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Image management functionality will be available in the next update.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};