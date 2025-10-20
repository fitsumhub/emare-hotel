import { useState, useCallback, useMemo } from 'react';

export interface ServiceRequest {
  id: string;
  serviceId: string;
  serviceName: string;
  customerName: string;
  roomNumber?: string;
  tableNumber?: string;
  requestTime: Date;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  price?: string;
}

export const useServices = () => {
  const [requests, setRequests] = useState<ServiceRequest[]>(() => {
    const saved = localStorage.getItem('serviceRequests');
    return saved ? JSON.parse(saved) : [];
  });

  const addServiceRequest = useCallback((serviceRequest: Omit<ServiceRequest, 'id' | 'requestTime' | 'status'>) => {
    const newRequest: ServiceRequest = {
      ...serviceRequest,
      id: Date.now().toString(),
      requestTime: new Date(),
      status: 'pending'
    };
    
    setRequests(current => {
      const updated = [...current, newRequest];
      localStorage.setItem('serviceRequests', JSON.stringify(updated));
      return updated;
    });
    
    return newRequest;
  }, []);

  const updateRequestStatus = useCallback((id: string, status: ServiceRequest['status']) => {
    setRequests(current => {
      const updated = current.map(request =>
        request.id === id ? { ...request, status } : request
      );
      localStorage.setItem('serviceRequests', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteRequest = useCallback((id: string) => {
    setRequests(current => {
      const updated = current.filter(request => request.id !== id);
      localStorage.setItem('serviceRequests', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const pendingRequests = useMemo(() => 
    requests.filter(request => request.status === 'pending')
  , [requests]);

  const completedRequests = useMemo(() => 
    requests.filter(request => request.status === 'completed')
  , [requests]);

  return {
    requests,
    addServiceRequest,
    updateRequestStatus,
    deleteRequest,
    pendingRequests,
    completedRequests
  };
};