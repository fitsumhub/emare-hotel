import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Building2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      toast({
        title: 'Missing information',
        description: 'Please fill in your name, email, and message.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // For now we simulate sending and store the inquiry locally
      const existing = JSON.parse(localStorage.getItem('emareContactInquiries') || '[]');
      existing.push({
        id: `inq-${Date.now()}`,
        ...form,
        createdAt: new Date().toISOString(),
        status: 'new',
      });
      localStorage.setItem('emareContactInquiries', JSON.stringify(existing));

      toast({
        title: 'Message sent',
        description: 'Thank you for reaching out. Our team will contact you shortly.',
      });

      setForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="about" className="section-shell bg-background">
      <div className="section-inner space-y-12">
        {/* About / Amenities */}
        <div className="section-header fade-in">
          <h2 className="section-title text-gradient-highlands">
            About Emare Hotel
          </h2>
          <p className="section-subtitle">
            Emare Hotel &amp; Restaurant combines contemporary comfort with authentic Ethiopian
            hospitality, located just minutes from Addis Ababa Bole International Airport.
          </p>
        </div>

        <div className="grid-responsive-2 gap-responsive items-start">
          <Card className="professional-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-ethiopian-green" />
                Our Story
              </CardTitle>
              <CardDescription>
                A modern boutique hotel inspired by Ethiopia&apos;s rich culture.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Since opening our doors in 2020, Emare Hotel has welcomed business and leisure
                travelers from around the world. We blend modern architecture with traditional
                design elements, premium rooms, and a renowned restaurant featuring authentic
                Ethiopian cuisine and international favorites.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our team is dedicated to delivering personalized service, from airport transfers
                and concierge support to curated local experiences across Addis Ababa.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge variant="secondary">Airport Transfer</Badge>
                <Badge variant="secondary">Conference Facilities</Badge>
                <Badge variant="secondary">Premium Restaurant</Badge>
                <Badge variant="secondary">24/7 Room Service</Badge>
              </div>
            </CardContent>
          </Card>

          <Card id="contact" className="professional-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-ethiopian-green" />
                Contact &amp; Reservations
              </CardTitle>
              <CardDescription>
                Send us a message and we&apos;ll get back to you within one business day.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={e => handleChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={form.phone}
                      onChange={e => handleChange('phone', e.target.value)}
                      placeholder="+251 ..."
                      type="tel"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={form.subject}
                    onChange={e => handleChange('subject', e.target.value)}
                    placeholder="Booking inquiry, event, feedback..."
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={form.message}
                    onChange={e => handleChange('message', e.target.value)}
                    placeholder="Tell us how we can help..."
                    rows={4}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-ethiopian-green to-saba-gold hover:from-ethiopian-green/90 hover:to-saba-gold/90"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-1 text-ethiopian-green" />
                  <div>
                    <p className="font-medium text-foreground">Visit Us</p>
                    <p>Bole Atlas Area, Near Airport</p>
                    <p>Addis Ababa, Ethiopia</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="h-4 w-4 mt-1 text-ethiopian-green" />
                  <div>
                    <p className="font-medium text-foreground">Call</p>
                    <p>+251 11 123 4567</p>
                    <p className="mt-1 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>24/7 reception</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="h-4 w-4 mt-1 text-ethiopian-green" />
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <p>info@emarehotel.et</p>
                    <p>reservations@emarehotel.et</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;


