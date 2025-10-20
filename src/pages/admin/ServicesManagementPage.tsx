import React from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ServicesManager } from '@/components/admin/ServicesManager';

const ServicesManagementPage: React.FC = () => {
  return (
    <AdminLayout title="Service Management" subtitle="Manage all service requests and bookings">
      <ServicesManager />
    </AdminLayout>
  );
};

export default ServicesManagementPage;