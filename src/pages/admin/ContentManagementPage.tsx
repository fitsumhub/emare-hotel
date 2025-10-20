import React from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ContentManager } from '@/components/admin/ContentManager';

const ContentManagementPage: React.FC = () => {
  return (
    <AdminLayout title="Content Management" subtitle="Manage website content and settings">
      <ContentManager />
    </AdminLayout>
  );
};

export default ContentManagementPage;