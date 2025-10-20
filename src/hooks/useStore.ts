import { useState, useCallback, useMemo } from 'react';

export interface StoreSettings {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  currency: string;
  taxRate: number;
  serviceCharge: number;
  openingHours: {
    [key: string]: { open: string; close: string; closed: boolean };
  };
}

export interface ServiceDefinition {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'room-service' | 'spa' | 'concierge' | 'laundry' | 'transportation' | 'dining';
  duration?: string;
  availability: boolean;
  image?: string;
}

export const useStore = () => {
  const [settings, setSettings] = useState<StoreSettings>(() => {
    const saved = localStorage.getItem('storeSettings');
    return saved ? JSON.parse(saved) : {
      id: '1',
      name: 'EMARE HOTEL AND RESTAURANT',
      address: '123 Hotel Street, Addis Ababa, Ethiopia',
      phone: '+251-11-123-4567',
      email: 'info@emarhotel.com',
      currency: 'ETB',
      taxRate: 15,
      serviceCharge: 10,
      openingHours: {
        monday: { open: '06:00', close: '23:00', closed: false },
        tuesday: { open: '06:00', close: '23:00', closed: false },
        wednesday: { open: '06:00', close: '23:00', closed: false },
        thursday: { open: '06:00', close: '23:00', closed: false },
        friday: { open: '06:00', close: '23:00', closed: false },
        saturday: { open: '06:00', close: '23:00', closed: false },
        sunday: { open: '07:00', close: '22:00', closed: false }
      }
    };
  });

  const [services, setServices] = useState<ServiceDefinition[]>(() => {
    const saved = localStorage.getItem('serviceDefinitions');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        name: 'Room Service',
        description: 'Order food and beverages to your room',
        price: 50,
        category: 'room-service',
        duration: '30-45 minutes',
        availability: true
      },
      {
        id: '2', 
        name: 'Laundry Service',
        description: 'Professional laundry and dry cleaning',
        price: 100,
        category: 'laundry',
        duration: '24 hours',
        availability: true
      },
      {
        id: '3',
        name: 'Airport Transfer',
        description: 'Transportation to/from airport',
        price: 300,
        category: 'transportation',
        duration: '1 hour',
        availability: true
      },
      {
        id: '4',
        name: 'Spa Treatment',
        description: 'Relaxing spa and massage services',
        price: 800,
        category: 'spa',
        duration: '60-90 minutes',
        availability: true
      }
    ];
  });

  const updateSettings = useCallback((newSettings: StoreSettings) => {
    setSettings(newSettings);
    localStorage.setItem('storeSettings', JSON.stringify(newSettings));
    
    // Dispatch event for real-time updates
    window.dispatchEvent(new CustomEvent('storeUpdated', { detail: newSettings }));
  }, []);

  const addService = useCallback((service: Omit<ServiceDefinition, 'id'>) => {
    const newService: ServiceDefinition = {
      ...service,
      id: Date.now().toString()
    };
    
    setServices(current => {
      const updated = [...current, newService];
      localStorage.setItem('serviceDefinitions', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('servicesUpdated', { detail: updated }));
      return updated;
    });
    
    return newService;
  }, []);

  const updateService = useCallback((id: string, updatedService: ServiceDefinition) => {
    setServices(current => {
      const updated = current.map(service =>
        service.id === id ? updatedService : service
      );
      localStorage.setItem('serviceDefinitions', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('servicesUpdated', { detail: updated }));
      return updated;
    });
  }, []);

  const deleteService = useCallback((id: string) => {
    setServices(current => {
      const updated = current.filter(service => service.id !== id);
      localStorage.setItem('serviceDefinitions', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('servicesUpdated', { detail: updated }));
      return updated;
    });
  }, []);

  const toggleServiceAvailability = useCallback((id: string) => {
    setServices(current => {
      const updated = current.map(service =>
        service.id === id ? { ...service, availability: !service.availability } : service
      );
      localStorage.setItem('serviceDefinitions', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('servicesUpdated', { detail: updated }));
      return updated;
    });
  }, []);

  const getServicesByCategory = useCallback((category: ServiceDefinition['category']) => {
    return services.filter(service => service.category === category);
  }, [services]);

  const availableServices = useMemo(() => 
    services.filter(service => service.availability)
  , [services]);

  const getCategories = useMemo(() => 
    [...new Set(services.map(service => service.category))]
  , [services]);

  return {
    settings,
    services,
    availableServices,
    updateSettings,
    addService,
    updateService,
    deleteService,
    toggleServiceAvailability,
    getServicesByCategory,
    getCategories
  };
};