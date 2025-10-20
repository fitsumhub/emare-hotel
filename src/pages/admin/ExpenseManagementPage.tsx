import React from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ExpenseManager } from '@/components/admin/ExpenseManager';

export default function ExpenseManagementPage() {
  return (
    <AdminLayout 
      title="Expense Management" 
      subtitle="Track and manage all business expenses"
    >
      <ExpenseManager />
    </AdminLayout>
  );
}