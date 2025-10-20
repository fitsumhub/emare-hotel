import React from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export default function AdminDashboardPage() {
  return (
    <AdminLayout 
      title="Dashboard" 
      subtitle="Overview of your hotel operations"
    >
      <AdminDashboard />
    </AdminLayout>
  );
}