import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingBag, Star, Package, AlertTriangle } from 'lucide-react';
import { calculateAnalytics } from '@/lib/localStorage';

const getStaticStats = () => [
  {
    title: 'Total Revenue',
    value: '67,450 ETB',
    change: '+12.5% from last month',
    trending: 'up',
    icon: DollarSign,
  },
  {
    title: 'Total Orders',
    value: '1,234',
    change: '+8.2% from last month',
    trending: 'up',
    icon: ShoppingBag,
  },
  {
    title: 'Active Customers',
    value: '892',
    change: '-2.1% from last month',
    trending: 'down',
    icon: Users,
  },
  {
    title: 'Avg. Rating',
    value: '4.8',
    change: '+0.2 from last month',
    trending: 'up',
    icon: Star,
  },
];

export const DashboardStats = React.memo(() => {
  const [realTimeStats, setRealTimeStats] = useState<any>(null);

  useEffect(() => {
    const analytics = calculateAnalytics('month');
    setRealTimeStats(analytics);
    
    // Get inventory and orders data
    const orders = JSON.parse(localStorage.getItem('hotel_orders') || '[]');
    const inventory = JSON.parse(localStorage.getItem('hotel_inventory') || '[]');
    
    const activeOrders = orders.filter((order: any) => 
      ['pending', 'confirmed', 'preparing', 'ready'].includes(order.status)
    ).length;
    
    const lowStockItems = inventory.filter((item: any) => 
      item.currentStock <= item.minimumStock
    ).length;

    const statsData = [
      {
        title: 'Total Revenue',
        value: `${analytics.totalRevenue.toFixed(2)} ETB`,
        change: '+12.5% from last month',
        trending: 'up',
        icon: DollarSign,
      },
      {
        title: 'Active Orders',
        value: activeOrders.toString(),
        change: '+8.2% from last month',
        trending: 'up',
        icon: ShoppingBag,
      },
      {
        title: 'Net Profit',
        value: `${analytics.profit.toFixed(2)} ETB`,
        change: analytics.profit > 0 ? '+15.3% from last month' : '-5.2% from last month',
        trending: analytics.profit > 0 ? 'up' : 'down',
        icon: TrendingUp,
      },
      {
        title: 'Low Stock Items',
        value: lowStockItems.toString(),
        change: lowStockItems > 0 ? 'Needs attention' : 'All good',
        trending: lowStockItems > 0 ? 'down' : 'up',
        icon: lowStockItems > 0 ? AlertTriangle : Package,
      },
    ];

    setRealTimeStats(statsData);
  }, []);

  const statsToShow = realTimeStats || getStaticStats();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsToShow.map((stat: any) => (
        <Card key={stat.title} className="professional-card hover-lift">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {stat.trending === 'up' ? (
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
              )}
              {stat.change}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
});

DashboardStats.displayName = 'DashboardStats';