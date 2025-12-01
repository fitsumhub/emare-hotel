import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, User, ArrowRight, Search, Tag } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: number;
  category: string;
  tags: string[];
  image: string;
  featured: boolean;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Experience Authentic Ethiopian Coffee Culture',
    excerpt: 'Discover the rich tradition of Ethiopian coffee ceremonies and how we bring this cultural experience to our guests.',
    content: 'Full content here...',
    author: ' Fitsum Enunu',
    date: '2024-11-25',
    readTime: 5,
    category: 'Culture',
    tags: ['Coffee', 'Culture', 'Tradition'],
    image: '/api/placeholder/600/400',
    featured: true
  },
  {
    id: '2',
    title: 'Luxury Redefined: Our New Executive Suites',
    excerpt: 'Take a tour of our newly renovated executive suites featuring modern amenities and traditional Ethiopian design elements.',
    content: 'Full content here...',
    author: 'Sarah Mengistu',
    date: '2024-11-20',
    readTime: 4,
    category: 'Accommodation',
    tags: ['Suites', 'Luxury', 'Renovation'],
    image: '/api/placeholder/600/400',
    featured: false
  },
  {
    id: '3',
    title: 'Culinary Journey: Ethiopian Cuisine Masterclass',
    excerpt: 'Join our chef for an exclusive masterclass on traditional Ethiopian cooking techniques and ingredients.',
    content: 'Full content here...',
    author: 'Chef Abraham',
    date: '2024-11-15',
    readTime: 6,
    category: 'Dining',
    tags: ['Cooking', 'Culinary', 'Masterclass'],
    image: '/api/placeholder/600/400',
    featured: false
  },
  {
    id: '4',
    title: 'Sustainable Luxury: Our Green Initiatives',
    excerpt: 'Learn about our commitment to sustainable practices and how we minimize our environmental impact.',
    content: 'Full content here...',
    author: 'Environmental Team',
    date: '2024-11-10',
    readTime: 7,
    category: 'Sustainability',
    tags: ['Green', 'Sustainability', 'Environment'],
    image: '/api/placeholder/600/400',
    featured: false
  },
  {
    id: '5',
    title: 'Wedding Season at Emare Hotel',
    excerpt: 'Celebrate your special day in our beautifully designed wedding venues with personalized service.',
    content: 'Full content here...',
    author: 'Events Team',
    date: '2024-11-05',
    readTime: 5,
    category: 'Events',
    tags: ['Wedding', 'Events', 'Celebration'],
    image: '/api/placeholder/600/400',
    featured: false
  },
  {
    id: '6',
    title: 'Behind the Scenes: Our Daily Operations',
    excerpt: 'Get an exclusive look at how we maintain our high standards of service and hospitality every day.',
    content: 'Full content here...',
    author: 'Operations Team',
    date: '2024-11-01',
    readTime: 8,
    category: 'Operations',
    tags: ['Operations', 'Service', 'Team'],
    image: '/api/placeholder/600/400',
    featured: false
  }
];

const categories = ['All', 'Culture', 'Accommodation', 'Dining', 'Sustainability', 'Events', 'Operations'];

export const BlogSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date');

  const filteredPosts = useMemo(() => {
    let filtered = blogPosts;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }

    // Sort posts
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'title':
          return a.title.localeCompare(b.title);
        case 'readTime':
          return a.readTime - b.readTime;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, selectedCategory, sortBy]);

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <section id="blog" className="section-shell bg-background">
      <div className="section-inner">
        <div className="section-header fade-in">
          <h2 className="section-title text-gradient-highlands">
            Latest News &amp; Stories
          </h2>
          <p className="section-subtitle">
            Stay updated with the latest happenings, cultural insights, and special offers from Emare Hotel
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 sm:mb-12 space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            {/* Search */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Latest First</SelectItem>
                <SelectItem value="title">Title A-Z</SelectItem>
                <SelectItem value="readTime">Read Time</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Featured Post */}
        {featuredPost && selectedCategory === 'All' && !searchQuery && (
          <div className="mb-12">
            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-64 lg:h-full object-cover"
                    loading="lazy"
                  />
                  <Badge className="absolute top-4 left-4 bg-yellow-500 text-black">
                    Featured
                  </Badge>
                </div>
                <div className="p-6 lg:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(featuredPost.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{featuredPost.readTime} min read</span>
                    </div>
                  </div>

                  <Badge variant="outline" className="w-fit mb-4">
                    {featuredPost.category}
                  </Badge>

                  <CardTitle className="text-2xl lg:text-3xl mb-4">
                    {featuredPost.title}
                  </CardTitle>

                  <CardDescription className="text-base mb-6">
                    {featuredPost.excerpt}
                  </CardDescription>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredPost.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Button asChild className="w-fit">
                    <Link to={`/blog/${featuredPost.id}`}>
                      Read Full Article
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Regular Posts Grid */}
        <div className="grid-responsive gap-responsive">
          {regularPosts.map((post) => (
            <Card key={post.id} className="group overflow-hidden hover-lift transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <Badge className="absolute top-3 left-3 bg-white/90 text-black">
                  {post.category}
                </Badge>
              </div>

              <CardHeader className="pb-2">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{post.readTime} min</span>
                  </div>
                </div>

                <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <CardDescription className="mb-4 line-clamp-3">
                  {post.excerpt}
                </CardDescription>

                <div className="flex flex-wrap gap-1 mb-4">
                  {post.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {post.tags.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{post.tags.length - 2}
                    </Badge>
                  )}
                </div>

                <Button variant="outline" asChild className="w-full group/btn">
                  <Link to={`/blog/${post.id}`}>
                    Read More
                    <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More / View All */}
        <div className="text-center mt-8 sm:mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link to="/blog">
              View All Articles
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 sm:mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Subscribe to our newsletter for the latest news, special offers, and cultural insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Input
              placeholder="Enter your email"
              type="email"
              className="flex-1"
            />
            <Button>Subscribe</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

BlogSection.displayName = 'BlogSection';