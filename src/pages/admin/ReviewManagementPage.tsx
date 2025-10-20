import React from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ReviewManager } from '@/components/admin/ReviewManager';

export default function ReviewManagementPage() {
  return (
    <AdminLayout 
      title="Review Management" 
      subtitle="Moderate and approve customer reviews"
    >
      <ReviewManager />
    </AdminLayout>
  );
}
