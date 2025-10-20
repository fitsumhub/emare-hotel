import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Quote, ThumbsUp, MessageCircle, Calendar } from 'lucide-react';
import { initializeSampleReviews } from '@/utils/sampleReviews';

interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  service: 'restaurant' | 'hotel' | 'room-service';
  helpful: number;
  verified: boolean;
}

// Load approved reviews from localStorage
const loadApprovedReviews = (): Review[] => {
  const approvedReviews = JSON.parse(localStorage.getItem('approvedReviews') || '[]');
  
  // Convert to display format
  return approvedReviews.map((review: any) => ({
    id: review.id,
    name: review.name,
    avatar: '/api/placeholder/40/40',
    rating: review.rating,
    date: review.date,
    comment: review.comment,
    service: review.service,
    helpful: review.helpful || 0,
    verified: true // All approved reviews are considered verified
  }));
};

export const ReviewsSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'restaurant' | 'hotel' | 'room-service'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'rating' | 'helpful'>('newest');
  const [reviews, setReviews] = useState<Review[]>([]);

  // Load approved reviews on component mount
  React.useEffect(() => {
    // Initialize sample reviews if none exist
    initializeSampleReviews();
    setReviews(loadApprovedReviews());
  }, []);

  const filteredReviews = reviews
    .filter(review => filter === 'all' || review.service === filter)
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'rating':
          return b.rating - a.rating;
        case 'helpful':
          return b.helpful - a.helpful;
        default:
          return 0;
      }
    });

  const averageRating = reviews.length > 0 ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;
  const totalReviews = reviews.length;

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

  return (
    <section id="reviews" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Customer Reviews
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear what our guests say about their experience at Emare Hotel
          </p>
        </div>

        {/* Review Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                <span className="text-3xl font-bold">{averageRating.toFixed(1)}</span>
              </div>
              <p className="text-muted-foreground">Average Rating</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold mb-2">{totalReviews}</div>
              <p className="text-muted-foreground">Total Reviews</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold mb-2">98%</div>
              <p className="text-muted-foreground">Would Recommend</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            size="sm"
          >
            All Reviews
          </Button>
          <Button
            variant={filter === 'restaurant' ? 'default' : 'outline'}
            onClick={() => setFilter('restaurant')}
            size="sm"
          >
            Restaurant
          </Button>
          <Button
            variant={filter === 'hotel' ? 'default' : 'outline'}
            onClick={() => setFilter('hotel')}
            size="sm"
          >
            Hotel
          </Button>
          <Button
            variant={filter === 'room-service' ? 'default' : 'outline'}
            onClick={() => setFilter('room-service')}
            size="sm"
          >
            Room Service
          </Button>
        </div>

        {/* Sort Options */}
        <div className="flex justify-center mb-8">
          <div className="flex gap-2">
            <Button
              variant={sortBy === 'newest' ? 'default' : 'outline'}
              onClick={() => setSortBy('newest')}
              size="sm"
            >
              Newest
            </Button>
            <Button
              variant={sortBy === 'rating' ? 'default' : 'outline'}
              onClick={() => setSortBy('rating')}
              size="sm"
            >
              Highest Rated
            </Button>
            <Button
              variant={sortBy === 'helpful' ? 'default' : 'outline'}
              onClick={() => setSortBy('helpful')}
              size="sm"
            >
              Most Helpful
            </Button>
          </div>
        </div>

        {/* Reviews Grid */}
        {filteredReviews.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center">
              <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-semibold mb-2">No Reviews Yet</h3>
              <p className="text-muted-foreground mb-4">
                Be the first to share your experience with us!
              </p>
              <Button variant="outline">
                Write a Review
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review) => (
            <Card key={review.id} className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={review.avatar} alt={review.name} />
                      <AvatarFallback>{review.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{review.name}</h4>
                        {review.verified && (
                          <Badge variant="secondary" className="text-xs">
                            Verified
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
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
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(review.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="mb-4">
                  <Badge className={`text-xs ${getServiceBadge(review.service)}`}>
                    {getServiceLabel(review.service)}
                  </Badge>
                </div>
                
                <div className="relative mb-4">
                  <Quote className="absolute -top-2 -left-2 h-6 w-6 text-muted-foreground/20" />
                  <p className="text-sm text-muted-foreground italic pl-4">
                    "{review.comment}"
                  </p>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{review.helpful}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      <span>Reply</span>
                    </div>
                  </div>
                  
                  <Button variant="ghost" size="sm">
                    <ThumbsUp className="h-4 w-4 mr-1" />
                    Helpful
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          </div>
        )}

        {/* Load More Button */}
        {filteredReviews.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Reviews
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReviewsSection;
