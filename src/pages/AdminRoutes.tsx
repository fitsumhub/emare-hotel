import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy load admin pages
const AdminDashboardPage = React.lazy(() => import('./admin/AdminDashboardPage'));
const MenuManagementPage = React.lazy(() => import('./admin/MenuManagementPage'));
const AnalyticsPage = React.lazy(() => import('./admin/AnalyticsPage'));
const ContentManagementPage = React.lazy(() => import('./admin/ContentManagementPage'));
const ServicesManagementPage = React.lazy(() => import('./admin/ServicesManagementPage'));
const OrdersManagementPage = React.lazy(() => import('./admin/OrdersManagementPage'));
const InventoryManagementPage = React.lazy(() => import('./admin/InventoryManagementPage'));
const ExpenseManagementPage = React.lazy(() => import('./admin/ExpenseManagementPage'));
const StoreManagementPage = React.lazy(() => import('./admin/StoreManagementPage'));
const ReviewManagementPage = React.lazy(() => import('./admin/ReviewManagementPage'));

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-96">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
  </div>
);

export default function AdminRoutes() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route index element={<AdminDashboardPage />} />
        <Route path="menu" element={<MenuManagementPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="content" element={<ContentManagementPage />} />
        <Route path="services" element={<ServicesManagementPage />} />
        <Route path="orders" element={<OrdersManagementPage />} />
        <Route path="inventory" element={<InventoryManagementPage />} />
        <Route path="expenses" element={<ExpenseManagementPage />} />
        <Route path="store" element={<StoreManagementPage />} />
        <Route path="customers" element={<div>Customers Page (Coming Soon)</div>} />
        <Route path="reservations" element={<div>Reservations Page (Coming Soon)</div>} />
        <Route path="reviews" element={<ReviewManagementPage />} />
      </Routes>
    </Suspense>
  );
}