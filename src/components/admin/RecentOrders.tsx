import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, ArrowUpRight } from 'lucide-react';

const recentOrders = [
  { id: '#ORD-001', customer: 'John Doe', amount: 125.50, status: 'completed', time: '2 mins ago' },
  { id: '#ORD-002', customer: 'Sarah Wilson', amount: 89.25, status: 'preparing', time: '5 mins ago' },
  { id: '#ORD-003', customer: 'Mike Johnson', amount: 156.75, status: 'pending', time: '8 mins ago' },
  { id: '#ORD-004', customer: 'Emma Brown', amount: 78.00, status: 'completed', time: '12 mins ago' },
];

export const RecentOrders = React.memo(() => {
  return (
    <Card className="professional-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Recent Orders
          <Button variant="outline" size="sm">
            View All Orders
            <ArrowUpRight className="h-3 w-3 ml-1" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 bg-accent/50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div>
                  <p className="font-medium">{order.id}</p>
                  <p className="text-sm text-muted-foreground">{order.customer}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Badge 
                  variant={order.status === 'completed' ? 'default' : 
                           order.status === 'preparing' ? 'secondary' : 'outline'}
                >
                  {order.status}
                </Badge>
                <div className="text-right">
                  <p className="font-medium">{order.amount.toFixed(2)} ETB</p>
                  <p className="text-sm text-muted-foreground flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {order.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
});

RecentOrders.displayName = 'RecentOrders';