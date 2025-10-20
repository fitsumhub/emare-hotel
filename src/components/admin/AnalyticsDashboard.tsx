import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrendingUp, TrendingDown, DollarSign, PieChart, BarChart3, Target } from 'lucide-react';
import { calculateAnalytics, getMenuItems } from '@/lib/localStorage';
import type { AnalyticsData } from '@/lib/localStorage';

interface AnalyticsDashboardProps {
  analytics: AnalyticsData;
  onPeriodChange: () => void;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ 
  analytics: initialAnalytics, 
  onPeriodChange 
}) => {
  const [period, setPeriod] = useState<'today' | 'week' | 'month'>('month');
  const [analytics, setAnalytics] = useState(initialAnalytics);
  const menuItems = getMenuItems();

  const handlePeriodChange = (newPeriod: 'today' | 'week' | 'month') => {
    setPeriod(newPeriod);
    const newAnalytics = calculateAnalytics(newPeriod);
    setAnalytics(newAnalytics);
    onPeriodChange();
  };

  const getItemName = (itemId: string) => {
    const item = menuItems.find(item => item.id === itemId);
    return item?.name || 'Unknown Item';
  };

  const profitMargin = analytics.totalRevenue > 0 
    ? (analytics.profit / analytics.totalRevenue) * 100 
    : 0;

  const formatCurrency = (amount: number) => `${amount.toFixed(2)} ETB`;

  const getCategoryIcon = (category: string) => {
    const icons = {
      ingredients: '🥬',
      utilities: '⚡',
      staff: '👥',
      maintenance: '🔧',
      supplies: '📦',
      other: '💼'
    };
    return icons[category as keyof typeof icons] || '💼';
  };

  return (
    <div className="space-y-6">
      {/* Period Selector */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Analytics Overview</CardTitle>
            <Select value={period} onValueChange={(value: 'today' | 'week' | 'month') => handlePeriodChange(value)}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">Last 7 Days</SelectItem>
                <SelectItem value="month">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
      </Card>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(analytics.totalRevenue)}
            </div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span className="text-xs text-muted-foreground">Revenue</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatCurrency(analytics.totalExpenses)}
            </div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingDown className="h-3 w-3 text-red-600" />
              <span className="text-xs text-muted-foreground">Total costs</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
            <Target className="h-4 w-4 text-gold" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${analytics.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(analytics.profit)}
            </div>
            <div className="flex items-center gap-1 mt-1">
              {analytics.profit >= 0 ? (
                <TrendingUp className="h-3 w-3 text-green-600" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-600" />
              )}
              <span className="text-xs text-muted-foreground">
                {analytics.profit >= 0 ? 'Profit' : 'Loss'}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profit Margin</CardTitle>
            <PieChart className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {profitMargin.toFixed(1)}%
            </div>
            <div className="flex items-center gap-1 mt-1">
              <BarChart3 className="h-3 w-3 text-primary" />
              <span className="text-xs text-muted-foreground">Margin</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Selling Items */}
      <Card>
        <CardHeader>
          <CardTitle>Top Selling Items</CardTitle>
        </CardHeader>
        <CardContent>
          {analytics.topSellingItems.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No sales data available for this period.
            </p>
          ) : (
            <div className="space-y-4">
              {analytics.topSellingItems.map((item, index) => (
                <div key={item.itemId} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="w-8 h-8 rounded-full flex items-center justify-center">
                      {index + 1}
                    </Badge>
                    <div>
                      <h3 className="font-medium">{getItemName(item.itemId)}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.quantity} sold
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">
                      {formatCurrency(item.revenue)}
                    </p>
                    <p className="text-xs text-muted-foreground">Revenue</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Expenses by Category */}
      <Card>
        <CardHeader>
          <CardTitle>Expenses by Category</CardTitle>
        </CardHeader>
        <CardContent>
          {Object.keys(analytics.expensesByCategory).length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No expense data available for this period.
            </p>
          ) : (
            <div className="space-y-4">
              {Object.entries(analytics.expensesByCategory)
                .sort(([,a], [,b]) => b - a)
                .map(([category, amount]) => {
                  const percentage = analytics.totalExpenses > 0 
                    ? (amount / analytics.totalExpenses) * 100 
                    : 0;
                  
                  return (
                    <div key={category} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{getCategoryIcon(category)}</span>
                          <span className="font-medium capitalize">{category}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-bold">{formatCurrency(amount)}</span>
                          <span className="text-sm text-muted-foreground ml-2">
                            ({percentage.toFixed(1)}%)
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              }
            </div>
          )}
        </CardContent>
      </Card>

      {/* Performance Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-green-600">✅ Strengths</h3>
              <ul className="space-y-2 text-sm">
                {analytics.profit > 0 && (
                  <li>• Positive profit margin of {profitMargin.toFixed(1)}%</li>
                )}
                {analytics.topSellingItems.length > 0 && (
                  <li>• {getItemName(analytics.topSellingItems[0].itemId)} is your top performer</li>
                )}
                {analytics.totalRevenue > analytics.totalExpenses && (
                  <li>• Revenue exceeds expenses by {formatCurrency(analytics.profit)}</li>
                )}
              </ul>
            </div>
            
            <div className="space-y-3">
              <h3 className="font-semibold text-orange-600">⚠️ Areas for Improvement</h3>
              <ul className="space-y-2 text-sm">
                {analytics.profit < 0 && (
                  <li>• Operating at a loss - review pricing and costs</li>
                )}
                {profitMargin < 20 && profitMargin > 0 && (
                  <li>• Profit margin below 20% - consider cost optimization</li>
                )}
                {analytics.topSellingItems.length === 0 && (
                  <li>• No sales data - start tracking menu item sales</li>
                )}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};