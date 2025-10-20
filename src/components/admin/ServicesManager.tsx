import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useServices } from '@/hooks/useServices';
import { useToast } from '@/hooks/use-toast';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  User, 
  MapPin, 
  Phone,
  Calendar,
  AlertCircle,
  Sparkles,
  Star,
  TrendingUp,
  Filter
} from 'lucide-react';

export const ServicesManager: React.FC = () => {
  const { requests, updateRequestStatus, deleteRequest, pendingRequests, completedRequests } = useServices();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('pending');

  const handleStatusUpdate = (id: string, status: 'confirmed' | 'completed' | 'cancelled') => {
    updateRequestStatus(id, status);
    toast({
      title: "Status updated",
      description: `Service request marked as ${status}`,
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      case 'confirmed':
        return <Badge variant="default"><AlertCircle className="h-3 w-3 mr-1" />Confirmed</Badge>;
      case 'completed':
        return <Badge variant="default" className="bg-green-500"><CheckCircle className="h-3 w-3 mr-1" />Completed</Badge>;
      case 'cancelled':
        return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" />Cancelled</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const RequestCard = ({ request }: { request: any }) => (
    <Card className="mb-4 border-l-4 border-l-primary hover:shadow-lg transition-all duration-200">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold">{request.serviceName}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Calendar className="h-3 w-3" />
                  {new Date(request.requestTime).toLocaleDateString()} at {new Date(request.requestTime).toLocaleTimeString()}
                </CardDescription>
              </div>
            </div>
          </div>
          {getStatusBadge(request.status)}
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-2 bg-background/50 rounded-lg">
              <User className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="font-medium">{request.customerName}</div>
                <div className="text-xs text-muted-foreground">Guest</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-2 bg-background/50 rounded-lg">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="font-medium">
                  {request.roomNumber ? `Room ${request.roomNumber}` : `Table ${request.tableNumber}`}
                </div>
                <div className="text-xs text-muted-foreground">Location</div>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            {request.price && (
              <div className="flex items-center gap-3 p-2 bg-primary/5 rounded-lg border border-primary/20">
                <TrendingUp className="h-4 w-4 text-primary" />
                <div>
                  <div className="font-medium text-primary">{request.price}</div>
                  <div className="text-xs text-muted-foreground">Service Cost</div>
                </div>
              </div>
            )}
            
            <div className="text-xs text-muted-foreground">
              <strong>Request ID:</strong> #{request.id.slice(-6).toUpperCase()}
            </div>
          </div>
        </div>
        
        {request.notes && (
          <div className="mb-4 p-3 bg-muted/50 rounded-lg">
            <div className="text-xs font-medium text-muted-foreground mb-1">Special Instructions:</div>
            <div className="text-sm">{request.notes}</div>
          </div>
        )}
        
        {request.status === 'pending' && (
          <div className="flex gap-3">
            <Button 
              size="sm" 
              onClick={() => handleStatusUpdate(request.id, 'confirmed')}
              className="flex-1 bg-gradient-hero font-medium"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Accept & Confirm
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => handleStatusUpdate(request.id, 'cancelled')}
              className="border-red-200 text-red-600 hover:bg-red-50"
            >
              <XCircle className="h-4 w-4 mr-2" />
              Decline
            </Button>
          </div>
        )}
        
        {request.status === 'confirmed' && (
          <Button 
            size="sm" 
            onClick={() => handleStatusUpdate(request.id, 'completed')}
            className="w-full bg-green-600 hover:bg-green-700 font-medium"
          >
            <Star className="h-4 w-4 mr-2" />
            Mark as Completed
          </Button>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8">
      {/* Enhanced Header with Notifications */}
      <div className="bg-gradient-hero text-primary-foreground rounded-2xl p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              <Sparkles className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">StayServe Management</h1>
              <p className="text-primary-foreground/80 text-lg">
                Professional Service Request Dashboard
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{pendingRequests.length}</div>
              <div className="text-xs text-primary-foreground/80">Pending</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{requests.length}</div>
              <div className="text-xs text-primary-foreground/80">Total</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{completedRequests.length}</div>
              <div className="text-xs text-primary-foreground/80">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">98%</div>
              <div className="text-xs text-primary-foreground/80">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <div className="font-semibold">{pendingRequests.length}</div>
              <div className="text-xs text-muted-foreground">Awaiting Action</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="font-semibold">{requests.filter(r => r.status === 'confirmed').length}</div>
              <div className="text-xs text-muted-foreground">In Progress</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <div className="font-semibold">{completedRequests.length}</div>
              <div className="text-xs text-muted-foreground">Completed Today</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Star className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <div className="font-semibold">4.9</div>
              <div className="text-xs text-muted-foreground">Avg. Rating</div>
            </div>
          </div>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pending">
            Pending ({pendingRequests.length})
          </TabsTrigger>
          <TabsTrigger value="all">
            All Requests ({requests.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedRequests.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingRequests.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No pending service requests</p>
              </CardContent>
            </Card>
          ) : (
            pendingRequests.map(request => (
              <RequestCard key={request.id} request={request} />
            ))
          )}
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          {requests.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No service requests yet</p>
              </CardContent>
            </Card>
          ) : (
            requests.map(request => (
              <RequestCard key={request.id} request={request} />
            ))
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedRequests.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <CheckCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No completed service requests</p>
              </CardContent>
            </Card>
          ) : (
            completedRequests.map(request => (
              <RequestCard key={request.id} request={request} />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};