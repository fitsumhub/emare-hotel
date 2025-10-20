import { useState, useEffect, useCallback } from 'react';
import { useServices } from './useServices';

export interface ServiceNotification {
  id: string;
  requestId: string;
  message: string;
  type: 'new' | 'status_change' | 'reminder';
  timestamp: Date;
  read: boolean;
}

export const useServiceNotifications = () => {
  const { requests } = useServices();
  const [notifications, setNotifications] = useState<ServiceNotification[]>(() => {
    const saved = localStorage.getItem('serviceNotifications');
    return saved ? JSON.parse(saved) : [];
  });

  // Create notification for new service requests
  useEffect(() => {
    const savedRequestIds = JSON.parse(localStorage.getItem('trackedRequestIds') || '[]');
    const newRequests = requests.filter(req => !savedRequestIds.includes(req.id));
    
    if (newRequests.length > 0) {
      const newNotifications = newRequests.map(req => ({
        id: `notif-${req.id}-${Date.now()}`,
        requestId: req.id,
        message: `New ${req.serviceName} request from ${req.customerName}`,
        type: 'new' as const,
        timestamp: new Date(),
        read: false
      }));

      setNotifications(prev => {
        const updated = [...prev, ...newNotifications];
        localStorage.setItem('serviceNotifications', JSON.stringify(updated));
        return updated;
      });

      // Update tracked request IDs
      const allRequestIds = requests.map(req => req.id);
      localStorage.setItem('trackedRequestIds', JSON.stringify(allRequestIds));
    }
  }, [requests]);

  const markAsRead = useCallback((notificationId: string) => {
    setNotifications(prev => {
      const updated = prev.map(notif =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      );
      localStorage.setItem('serviceNotifications', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => {
      const updated = prev.map(notif => ({ ...notif, read: true }));
      localStorage.setItem('serviceNotifications', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteNotification = useCallback((notificationId: string) => {
    setNotifications(prev => {
      const updated = prev.filter(notif => notif.id !== notificationId);
      localStorage.setItem('serviceNotifications', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const unreadCount = notifications.filter(notif => !notif.read).length;

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification
  };
};