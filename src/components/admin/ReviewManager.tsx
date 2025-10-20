import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Star, CheckCircle, XCircle, Eye, Edit, Trash2, Filter, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { initializeSampleReviews } from '@/utils/sampleReviews';

interface Review {
  id: string;
  name: string;
  email: string;
  service: 'restaurant' | 'hotel' | 'room-service';
  rating: number;
  title: string;
  comment: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  helpful: number;
  adminNotes?: string;
}

export const ReviewManager: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [filteredReviews, setFilteredReviews] = useState<Review[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [serviceFilter, setServiceFilter] = useState<'all' | 'restaurant' | 'hotel' | 'room-service'>('all');
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    // Initialize sample reviews if none exist
    initializeSampleReviews();
    loadReviews();
  }, []);

  useEffect(() => {
    filterReviews();
  }, [reviews, searchQuery, statusFilter, serviceFilter]);

  const loadReviews = () => {
    // Load pending reviews from localStorage
    const pendingReviews = JSON.parse(localStorage.getItem('pendingReviews') || '[]');
    
    // Load approved reviews from localStorage
    const approvedReviews = JSON.parse(localStorage.getItem('approvedReviews') || '[]');
    
    // Load rejected reviews from localStorage
    const rejectedReviews = JSON.parse(localStorage.getItem('rejectedReviews') || '[]');
    
    setReviews([...pendingReviews, ...approvedReviews, ...rejectedReviews]);
  };

  const filterReviews = () => {
    let filtered = reviews;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(review => 
        review.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.comment.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(review => review.status === statusFilter);
    }

    // Filter by service
    if (serviceFilter !== 'all') {
      filtered = filtered.filter(review => review.service === serviceFilter);
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    setFilteredReviews(filtered);
  };

  const approveReview = (reviewId: string) => {
    const review = reviews.find(r => r.id === reviewId);
    if (!review) return;

    // Update review status
    const updatedReview = { ...review, status: 'approved' as const };
    
    // Remove from pending
    const pendingReviews = JSON.parse(localStorage.getItem('pendingReviews') || '[]');
    const updatedPending = pendingReviews.filter((r: Review) => r.id !== reviewId);
    localStorage.setItem('pendingReviews', JSON.stringify(updatedPending));
    
    // Add to approved
    const approvedReviews = JSON.parse(localStorage.getItem('approvedReviews') || '[]');
    approvedReviews.push(updatedReview);
    localStorage.setItem('approvedReviews', JSON.stringify(approvedReviews));
    
    // Update state
    setReviews(prev => prev.map(r => r.id === reviewId ? updatedReview : r));
    
    toast({
      title: "Review Approved",
      description: "The review has been published and is now visible to customers.",
    });
  };

  const rejectReview = (reviewId: string, reason?: string) => {
    const review = reviews.find(r => r.id === reviewId);
    if (!review) return;

    // Update review status
    const updatedReview = { 
      ...review, 
      status: 'rejected' as const,
      adminNotes: reason || 'Review rejected by admin'
    };
    
    // Remove from pending
    const pendingReviews = JSON.parse(localStorage.getItem('pendingReviews') || '[]');
    const updatedPending = pendingReviews.filter((r: Review) => r.id !== reviewId);
    localStorage.setItem('pendingReviews', JSON.stringify(updatedPending));
    
    // Add to rejected
    const rejectedReviews = JSON.parse(localStorage.getItem('rejectedReviews') || '[]');
    rejectedReviews.push(updatedReview);
    localStorage.setItem('rejectedReviews', JSON.stringify(rejectedReviews));
    
    // Update state
    setReviews(prev => prev.map(r => r.id === reviewId ? updatedReview : r));
    
    toast({
      title: "Review Rejected",
      description: "The review has been rejected and will not be published.",
    });
  };

  const deleteReview = (reviewId: string) => {
    // Remove from all storage
    const pendingReviews = JSON.parse(localStorage.getItem('pendingReviews') || '[]');
    const approvedReviews = JSON.parse(localStorage.getItem('approvedReviews') || '[]');
    const rejectedReviews = JSON.parse(localStorage.getItem('rejectedReviews') || '[]');
    
    const updatedPending = pendingReviews.filter((r: Review) => r.id !== reviewId);
    const updatedApproved = approvedReviews.filter((r: Review) => r.id !== reviewId);
    const updatedRejected = rejectedReviews.filter((r: Review) => r.id !== reviewId);
    
    localStorage.setItem('pendingReviews', JSON.stringify(updatedPending));
    localStorage.setItem('approvedReviews', JSON.stringify(updatedApproved));
    localStorage.setItem('rejectedReviews', JSON.stringify(updatedRejected));
    
    // Update state
    setReviews(prev => prev.filter(r => r.id !== reviewId));
    
    toast({
      title: "Review Deleted",
      description: "The review has been permanently deleted.",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'approved':
        return <Badge variant="default" className="bg-green-100 text-green-800">Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getServiceBadge = (service: string) => {
    const colors = {
      restaurant: 'bg-green-100 text-green-800',
      hotel: 'bg-blue-100 text-blue-800',
      'room-service': 'bg-purple-100 text-purple-800'
    };
    return colors[service as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getServiceLabel = (service: string) => {
    const labels = {
      restaurant: 'Restaurant',
      hotel: 'Hotel',
      'room-service': 'Room Service'
    };
    return labels[service as keyof typeof labels] || service;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Review Management</h2>
          <p className="text-muted-foreground">
            Manage customer reviews and moderate content
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          {filteredReviews.length} review{filteredReviews.length !== 1 ? 's' : ''} found
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search reviews..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={(value: any) => setStatusFilter(value)}>
              <SelectTrigger>
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={serviceFilter} onValueChange={(value: any) => setServiceFilter(value)}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                <SelectItem value="restaurant">Restaurant</SelectItem>
                <SelectItem value="hotel">Hotel</SelectItem>
                <SelectItem value="room-service">Room Service</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <Card key={review.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-lg">{review.name}</h3>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${
                            i < review.rating 
                              ? 'fill-yellow-400 text-yellow-400' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                      <span className="text-sm text-muted-foreground ml-1">
                        {review.rating}/5
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    {getStatusBadge(review.status)}
                    <Badge className={`text-xs ${getServiceBadge(review.service)}`}>
                      {getServiceLabel(review.service)}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {formatDate(review.date)}
                    </span>
                  </div>
                  
                  <h4 className="font-medium mb-2">{review.title}</h4>
                  <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                    {review.comment}
                  </p>
                  
                  {review.adminNotes && (
                    <div className="bg-muted p-3 rounded-lg">
                      <p className="text-sm font-medium mb-1">Admin Notes:</p>
                      <p className="text-sm text-muted-foreground">{review.adminNotes}</p>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-2 ml-4">
                  {review.status === 'pending' && (
                    <>
                      <Button
                        size="sm"
                        onClick={() => approveReview(review.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => rejectReview(review.id)}
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </>
                  )}
                  
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Review Details</DialogTitle>
                        <DialogDescription>
                          Full review content and customer information
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold">{review.title}</h4>
                          <p className="text-muted-foreground mt-2">{review.comment}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Customer:</span> {review.name}
                          </div>
                          <div>
                            <span className="font-medium">Email:</span> {review.email}
                          </div>
                          <div>
                            <span className="font-medium">Service:</span> {getServiceLabel(review.service)}
                          </div>
                          <div>
                            <span className="font-medium">Rating:</span> {review.rating}/5
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteReview(review.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">No reviews found matching your criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ReviewManager;
