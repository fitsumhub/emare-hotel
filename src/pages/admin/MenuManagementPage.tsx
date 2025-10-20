import React from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { MenuManager } from '@/components/admin/MenuManager';

export default function MenuManagementPage() {
  return (
    <AdminLayout 
      title="Menu Management" 
      subtitle="Manage your restaurant menu items and pricing"
    >
      <MenuManager />
    </AdminLayout>
  );
}