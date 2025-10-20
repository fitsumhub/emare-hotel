import React from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { OrdersManager } from '@/components/admin/OrdersManager';

export default function OrdersManagementPage() {
  return (
    <AdminLayout 
      title="Orders Management" 
      subtitle="Track and manage all customer orders"
    >
      <OrdersManager />
    </AdminLayout>
  );
}