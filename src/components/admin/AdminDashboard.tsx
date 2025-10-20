import React from 'react';
import { DashboardStats } from './DashboardStats';
import { DashboardCharts } from './DashboardCharts';
import { RecentOrders } from './RecentOrders';
import { PaymentAnalytics } from './PaymentAnalytics';

export const AdminDashboard = React.memo(() => {
  return (
    <div className="space-y-6">
      <DashboardStats />
      <DashboardCharts />
      <PaymentAnalytics />
      <RecentOrders />
    </div>
  );
});

AdminDashboard.displayName = 'AdminDashboard';