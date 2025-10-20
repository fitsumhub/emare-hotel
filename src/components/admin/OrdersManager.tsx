import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  Search,
  Filter,
  MapPin,
  User,
  Calendar,
  DollarSign,
  Phone,
  Package,
  Trash2
} from 'lucide-react';

interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  orderTime: string;
  deliveryLocation: {
    type: 'table' | 'room';
    number: string;
  };
  paymentStatus: 'pending' | 'paid' | 'refunded';
  notes?: string;
}

export const OrdersManager: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('active');
  const { toast } = useToast();

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    filterOrders();
  }, [orders, searchTerm, statusFilter, activeTab]);

  const loadOrders = () => {
    // Load from localStorage or API
    const savedOrders = localStorage.getItem('hotel_orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // Sample orders for demonstration
      const sampleOrders: Order[] = [
        {
          id: '1',
          customerName: 'Ahmed Hassan',
          customerPhone: '+251911234567',
          items: [
            { id: '1', name: 'Truffle Risotto', quantity: 2, price: 28.50 },
            { id: '2', name: 'Chocolate Soufflé', quantity: 1, price: 16.00 }
          ],
          total: 73.00,
          status: 'preparing',
          orderTime: new Date().toISOString(),
          deliveryLocation: { type: 'room', number: '205' },
          paymentStatus: 'paid'
        },
        {
          id: '2',
          customerName: 'Fatima Ali',
          customerPhone: '+251922345678',
          items: [
            { id: '2', name: 'Seafood Linguine', quantity: 1, price: 32.00 }
          ],
          total: 32.00,
          status: 'pending',
          orderTime: new Date(Date.now() - 300000).toISOString(),
          deliveryLocation: { type: 'table', number: '12' },
          paymentStatus: 'paid'
        }
      ];
      setOrders(sampleOrders);
      localStorage.setItem('hotel_orders', JSON.stringify(sampleOrders));
    }
  };

  const filterOrders = () => {
    let filtered = orders;

    // Filter by tab
    switch (activeTab) {
      case 'active':
        filtered = filtered.filter(order => 
          ['pending', 'confirmed', 'preparing', 'ready'].includes(order.status)
        );
        break;
      case 'completed':
        filtered = filtered.filter(order => 
          ['delivered'].includes(order.status)
        );
        break;
      case 'cancelled':
        filtered = filtered.filter(order => 
          order.status === 'cancelled'
        );
        break;
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(order => 
        order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerPhone.includes(searchTerm)
      );
    }

    setFilteredOrders(filtered);
  };

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('hotel_orders', JSON.stringify(updatedOrders));
    
    // Dispatch real-time update
    window.dispatchEvent(new CustomEvent('ordersUpdated', { detail: updatedOrders }));
    
    toast({
      title: "Status updated",
      description: `Order #${orderId} marked as ${newStatus}`,
    });
  };

  const deleteOrder = (orderId: string) => {
    if (confirm('Are you sure you want to delete this order?')) {
      const updatedOrders = orders.filter(order => order.id !== orderId);
      setOrders(updatedOrders);
      localStorage.setItem('hotel_orders', JSON.stringify(updatedOrders));
      
      window.dispatchEvent(new CustomEvent('ordersUpdated', { detail: updatedOrders }));
      
      toast({
        title: "Order deleted",
        description: `Order #${orderId} has been deleted`,
      });
    }
  };

  const getStatusBadge = (status: Order['status']) => {
    const statusConfig = {
      pending: { variant: 'secondary' as const, icon: Clock, label: 'Pending' },
      confirmed: { variant: 'default' as const, icon: CheckCircle, label: 'Confirmed' },
      preparing: { variant: 'default' as const, icon: Package, label: 'Preparing' },
      ready: { variant: 'default' as const, icon: CheckCircle, label: 'Ready' },
      delivered: { variant: 'default' as const, icon: CheckCircle, label: 'Delivered' },
      cancelled: { variant: 'destructive' as const, icon: XCircle, label: 'Cancelled' }
    };

    const config = statusConfig[status];
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className={status === 'delivered' ? 'bg-green-500' : ''}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const getStatusActions = (order: Order) => {
    switch (order.status) {
      case 'pending':
        return (
          <div className="flex gap-2">
            <Button 
              size="sm" 
              onClick={() => updateOrderStatus(order.id, 'confirmed')}
              className="flex-1"
            >
              Confirm
            </Button>
            <Button 
              size="sm" 
              variant="destructive" 
              onClick={() => updateOrderStatus(order.id, 'cancelled')}
            >
              Cancel
            </Button>
          </div>
        );
      case 'confirmed':
        return (
          <Button 
            size="sm" 
            onClick={() => updateOrderStatus(order.id, 'preparing')}
            className="w-full"
          >
            Start Preparing
          </Button>
        );
      case 'preparing':
        return (
          <Button 
            size="sm" 
            onClick={() => updateOrderStatus(order.id, 'ready')}
            className="w-full"
          >
            Mark Ready
          </Button>
        );
      case 'ready':
        return (
          <Button 
            size="sm" 
            onClick={() => updateOrderStatus(order.id, 'delivered')}
            className="w-full"
          >
            Mark Delivered
          </Button>
        );
      default:
        return null;
    }
  };

  const OrderCard = ({ order }: { order: Order }) => (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">Order #{order.id}</CardTitle>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(order.orderTime).toLocaleString()}
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                {order.total.toFixed(2)} ETB
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            {getStatusBadge(order.status)}
            <Badge variant={order.paymentStatus === 'paid' ? 'default' : 'secondary'}>
              {order.paymentStatus}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {/* Customer Info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">{order.customerName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{order.customerPhone}</span>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>
              {order.deliveryLocation.type === 'room' ? 'Room' : 'Table'} {order.deliveryLocation.number}
            </span>
          </div>

          {/* Items */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Order Items:</h4>
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between text-sm bg-muted/50 p-2 rounded">
                <span>{item.quantity}x {item.name}</span>
                <span>{(item.quantity * item.price).toFixed(2)} ETB</span>
              </div>
            ))}
          </div>

          {/* Notes */}
          {order.notes && (
            <div className="text-sm">
              <strong>Notes:</strong> {order.notes}
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2">
            {getStatusActions(order)}
            {order.status === 'delivered' || order.status === 'cancelled' ? (
              <Button 
                size="sm" 
                variant="destructive" 
                onClick={() => deleteOrder(order.id)}
                className="w-full"
              >
                <Trash2 className="h-3 w-3 mr-1" />
                Delete Order
              </Button>
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Orders Management</h2>
          <p className="text-muted-foreground">
            Track and manage all customer orders
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary" className="text-lg px-3 py-1">
            {orders.filter(o => ['pending', 'confirmed', 'preparing', 'ready'].includes(o.status)).length} Active
          </Badge>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Label htmlFor="search">Search Orders</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search by order ID, customer name, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="status-filter">Filter by Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger id="status-filter" className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="preparing">Preparing</SelectItem>
                  <SelectItem value="ready">Ready</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="active">
            Active Orders ({orders.filter(o => ['pending', 'confirmed', 'preparing', 'ready'].includes(o.status)).length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({orders.filter(o => o.status === 'delivered').length})
          </TabsTrigger>
          <TabsTrigger value="cancelled">
            Cancelled ({orders.filter(o => o.status === 'cancelled').length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {filteredOrders.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No orders found</p>
              </CardContent>
            </Card>
          ) : (
            filteredOrders.map(order => (
              <OrderCard key={order.id} order={order} />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};