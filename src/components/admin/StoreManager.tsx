import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Pencil, Trash2, Plus, Settings, Clock, Store, Wrench } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useStore, type ServiceDefinition, type StoreSettings } from '@/hooks/useStore';

export const StoreManager: React.FC = () => {
  const { settings, services, updateSettings, addService, updateService, deleteService, toggleServiceAvailability } = useStore();
  const { toast } = useToast();
  
  const [isServiceDialogOpen, setIsServiceDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceDefinition | null>(null);
  const [serviceFormData, setServiceFormData] = useState<Partial<ServiceDefinition>>({
    name: '',
    description: '',
    price: 0,
    category: 'room-service',
    duration: '',
    availability: true
  });

  const [storeFormData, setStoreFormData] = useState<StoreSettings>(settings);

  const handleStoreUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(storeFormData);
    toast({
      title: 'Store settings updated',
      description: 'Your store settings have been successfully updated.',
    });
  };

  const handleServiceEdit = (service: ServiceDefinition) => {
    setEditingService(service);
    setServiceFormData(service);
    setIsServiceDialogOpen(true);
  };

  const handleServiceDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this service?')) {
      deleteService(id);
      toast({
        title: 'Service deleted',
        description: 'Service has been successfully deleted.',
      });
    }
  };

  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!serviceFormData.name || !serviceFormData.price || !serviceFormData.category) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive'
      });
      return;
    }

    const serviceData: ServiceDefinition = {
      id: editingService?.id || Date.now().toString(),
      name: serviceFormData.name!,
      description: serviceFormData.description || '',
      price: Number(serviceFormData.price),
      category: serviceFormData.category!,
      duration: serviceFormData.duration || '',
      availability: serviceFormData.availability || true
    };

    if (editingService) {
      updateService(editingService.id, serviceData);
      toast({
        title: 'Service updated',
        description: 'Service has been successfully updated.',
      });
    } else {
      addService(serviceData);
      toast({
        title: 'Service added',
        description: 'New service has been successfully added.',
      });
    }

    setIsServiceDialogOpen(false);
    setEditingService(null);
    setServiceFormData({
      name: '',
      description: '',
      price: 0,
      category: 'room-service',
      duration: '',
      availability: true
    });
  };

  const categories = [
    { value: 'room-service', label: 'Room Service' },
    { value: 'spa', label: 'Spa & Wellness' },
    { value: 'concierge', label: 'Concierge' },
    { value: 'laundry', label: 'Laundry' },
    { value: 'transportation', label: 'Transportation' },
    { value: 'dining', label: 'Dining' }
  ];

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  return (
    <div className="space-y-6">
      <Tabs defaultValue="settings" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="settings">Store Settings</TabsTrigger>
          <TabsTrigger value="services">Services Management</TabsTrigger>
        </TabsList>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="h-5 w-5" />
                Store Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleStoreUpdate} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Business Name</Label>
                    <Input
                      id="name"
                      value={storeFormData.name}
                      onChange={(e) => setStoreFormData(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={storeFormData.phone}
                      onChange={(e) => setStoreFormData(prev => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    value={storeFormData.address}
                    onChange={(e) => setStoreFormData(prev => ({ ...prev, address: e.target.value }))}
                    rows={2}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={storeFormData.email}
                      onChange={(e) => setStoreFormData(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="currency">Currency</Label>
                    <Select 
                      value={storeFormData.currency} 
                      onValueChange={(value) => setStoreFormData(prev => ({ ...prev, currency: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ETB">Ethiopian Birr (ETB)</SelectItem>
                        <SelectItem value="USD">US Dollar (USD)</SelectItem>
                        <SelectItem value="EUR">Euro (EUR)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="taxRate">Tax Rate (%)</Label>
                    <Input
                      id="taxRate"
                      type="number"
                      step="0.1"
                      value={storeFormData.taxRate}
                      onChange={(e) => setStoreFormData(prev => ({ ...prev, taxRate: parseFloat(e.target.value) }))}
                    />
                  </div>
                </div>

                <div>
                  <Label>Opening Hours</Label>
                  <div className="space-y-3 mt-2">
                    {days.map(day => (
                      <div key={day} className="flex items-center gap-4 p-3 border rounded-lg">
                        <div className="w-20 capitalize font-medium">{day}</div>
                        <Switch
                          checked={!storeFormData.openingHours[day]?.closed}
                          onCheckedChange={(checked) => 
                            setStoreFormData(prev => ({
                              ...prev,
                              openingHours: {
                                ...prev.openingHours,
                                [day]: { ...prev.openingHours[day], closed: !checked }
                              }
                            }))
                          }
                        />
                        {!storeFormData.openingHours[day]?.closed && (
                          <>
                            <Input
                              type="time"
                              value={storeFormData.openingHours[day]?.open || '09:00'}
                              onChange={(e) => 
                                setStoreFormData(prev => ({
                                  ...prev,
                                  openingHours: {
                                    ...prev.openingHours,
                                    [day]: { ...prev.openingHours[day], open: e.target.value }
                                  }
                                }))
                              }
                              className="w-32"
                            />
                            <span>to</span>
                            <Input
                              type="time"
                              value={storeFormData.openingHours[day]?.close || '18:00'}
                              onChange={(e) => 
                                setStoreFormData(prev => ({
                                  ...prev,
                                  openingHours: {
                                    ...prev.openingHours,
                                    [day]: { ...prev.openingHours[day], close: e.target.value }
                                  }
                                }))
                              }
                              className="w-32"
                            />
                          </>
                        )}
                        {storeFormData.openingHours[day]?.closed && (
                          <span className="text-muted-foreground">Closed</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <Button type="submit" className="w-full">
                  Update Store Settings
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="services">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                Services Management
              </CardTitle>
              <Dialog open={isServiceDialogOpen} onOpenChange={setIsServiceDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    onClick={() => {
                      setEditingService(null);
                      setServiceFormData({
                        name: '',
                        description: '',
                        price: 0,
                        category: 'room-service',
                        duration: '',
                        availability: true
                      });
                    }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Service
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>
                      {editingService ? 'Edit Service' : 'Add New Service'}
                    </DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleServiceSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="serviceName">Service Name *</Label>
                        <Input
                          id="serviceName"
                          value={serviceFormData.name}
                          onChange={(e) => setServiceFormData(prev => ({ ...prev, name: e.target.value }))}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="serviceCategory">Category *</Label>
                        <Select 
                          value={serviceFormData.category} 
                          onValueChange={(value: ServiceDefinition['category']) => 
                            setServiceFormData(prev => ({ ...prev, category: value }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map(cat => (
                              <SelectItem key={cat.value} value={cat.value}>
                                {cat.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="serviceDescription">Description</Label>
                      <Textarea
                        id="serviceDescription"
                        value={serviceFormData.description}
                        onChange={(e) => setServiceFormData(prev => ({ ...prev, description: e.target.value }))}
                        rows={3}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="servicePrice">Price (ETB) *</Label>
                        <Input
                          id="servicePrice"
                          type="number"
                          step="0.01"
                          value={serviceFormData.price}
                          onChange={(e) => setServiceFormData(prev => ({ ...prev, price: parseFloat(e.target.value) }))}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="serviceDuration">Duration</Label>
                        <Input
                          id="serviceDuration"
                          value={serviceFormData.duration}
                          onChange={(e) => setServiceFormData(prev => ({ ...prev, duration: e.target.value }))}
                          placeholder="e.g., 30 minutes, 2 hours"
                        />
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={serviceFormData.availability}
                        onCheckedChange={(checked) => setServiceFormData(prev => ({ ...prev, availability: checked }))}
                      />
                      <Label>Service Available</Label>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setIsServiceDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">
                        {editingService ? 'Update' : 'Add'} Service
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {services.map((service) => (
                  <Card key={service.id} className="relative">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{service.name}</CardTitle>
                          <Badge variant="outline" className="mt-1">
                            {categories.find(c => c.value === service.category)?.label}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1">
                          <Switch
                            checked={service.availability}
                            onCheckedChange={() => toggleServiceAvailability(service.id)}
                          />
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {service.description}
                      </p>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-primary">
                            {service.price.toFixed(2)} ETB
                          </span>
                          {service.duration && (
                            <div className="flex items-center text-xs text-muted-foreground">
                              <Clock className="h-3 w-3 mr-1" />
                              {service.duration}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => handleServiceEdit(service)}
                            className="flex-1"
                          >
                            <Pencil className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive" 
                            onClick={() => handleServiceDelete(service.id)}
                            className="flex-1"
                          >
                            <Trash2 className="h-3 w-3 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};