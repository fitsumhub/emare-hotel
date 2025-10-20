import React from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { InventoryManager } from '@/components/admin/InventoryManager';

export default function InventoryManagementPage() {
  return (
    <AdminLayout 
      title="Inventory Management" 
      subtitle="Track and manage your inventory levels"
    >
      <InventoryManager />
    </AdminLayout>
  );
}