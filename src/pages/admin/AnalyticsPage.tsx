import React, { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { AnalyticsDashboard } from '@/components/admin/AnalyticsDashboard';
import { calculateAnalytics } from '@/lib/localStorage';
import type { AnalyticsData } from '@/lib/localStorage';

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    const data = calculateAnalytics('month');
    setAnalytics(data);
  }, []);

  const refreshAnalytics = () => {
    const data = calculateAnalytics('month');
    setAnalytics(data);
  };

  if (!analytics) return <div>Loading...</div>;

  return (
    <AdminLayout 
      title="Analytics" 
      subtitle="Detailed insights and performance metrics"
    >
      <AnalyticsDashboard analytics={analytics} onPeriodChange={refreshAnalytics} />
    </AdminLayout>
  );
}