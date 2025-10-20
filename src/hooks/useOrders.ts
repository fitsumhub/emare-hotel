import { useState, useEffect } from 'react';

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  orderTime: string;
  deliveryLocation: {
    type: 'table' | 'room';
    number: string;
  };
  paymentStatus: 'pending' | 'paid' | 'refunded';
  notes?: string;
}

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    try {
      const savedOrders = localStorage.getItem('hotel_orders');
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const addOrder = (order: Order) => {
    const newOrders = [order, ...orders];
    setOrders(newOrders);
    localStorage.setItem('hotel_orders', JSON.stringify(newOrders));
    window.dispatchEvent(new CustomEvent('ordersUpdated', { detail: newOrders }));
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    const newOrders = orders.map(order => 
      order.id === id ? { ...order, status } : order
    );
    setOrders(newOrders);
    localStorage.setItem('hotel_orders', JSON.stringify(newOrders));
    window.dispatchEvent(new CustomEvent('ordersUpdated', { detail: newOrders }));
  };

  const updateOrder = (id: string, updatedOrder: Partial<Order>) => {
    const newOrders = orders.map(order => 
      order.id === id ? { ...order, ...updatedOrder } : order
    );
    setOrders(newOrders);
    localStorage.setItem('hotel_orders', JSON.stringify(newOrders));
    window.dispatchEvent(new CustomEvent('ordersUpdated', { detail: newOrders }));
  };

  const deleteOrder = (id: string) => {
    const newOrders = orders.filter(order => order.id !== id);
    setOrders(newOrders);
    localStorage.setItem('hotel_orders', JSON.stringify(newOrders));
    window.dispatchEvent(new CustomEvent('ordersUpdated', { detail: newOrders }));
  };

  const getOrdersByStatus = (status: Order['status'] | 'active' | 'completed') => {
    if (status === 'active') {
      return orders.filter(order => 
        ['pending', 'confirmed', 'preparing', 'ready'].includes(order.status)
      );
    }
    if (status === 'completed') {
      return orders.filter(order => order.status === 'delivered');
    }
    return orders.filter(order => order.status === status);
  };

  const getTodaysOrders = () => {
    const today = new Date().toDateString();
    return orders.filter(order => 
      new Date(order.orderTime).toDateString() === today
    );
  };

  const getTotalRevenue = (period: 'today' | 'week' | 'month' = 'month') => {
    let startDate = new Date();
    
    switch (period) {
      case 'today':
        startDate.setHours(0, 0, 0, 0);
        break;
      case 'week':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(startDate.getMonth() - 1);
        break;
    }

    return orders
      .filter(order => 
        new Date(order.orderTime) >= startDate && 
        order.paymentStatus === 'paid'
      )
      .reduce((total, order) => total + order.total, 0);
  };

  return {
    orders,
    loading,
    addOrder,
    updateOrderStatus,
    updateOrder,
    deleteOrder,
    getOrdersByStatus,
    getTodaysOrders,
    getTotalRevenue,
    refreshOrders: loadOrders
  };
};