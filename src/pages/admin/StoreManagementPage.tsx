import React from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { StoreManager } from '@/components/admin/StoreManager';

export default function StoreManagementPage() {
  return (
    <AdminLayout 
      title="Store Management" 
      subtitle="Manage store settings and service definitions"
    >
      <StoreManager />
    </AdminLayout>
  );
}