import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { HotelNavbar } from '@/components/HotelNavbar';
import { HotelFooter } from '@/components/HotelFooter';
import { Calendar, Clock, User, ArrowLeft, Tag, Share2, Heart, MessageCircle } from 'lucide-react';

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
    content: `
# Experience Authentic Ethiopian Coffee Culture

Ethiopia is widely regarded as the birthplace of coffee, and our hotel takes great pride in sharing this rich cultural tradition with our guests. The Ethiopian coffee ceremony is more than just a way to serve coffee—it's a ritual that embodies hospitality, community, and tradition.

## The Origins of Coffee

Legend has it that coffee was discovered in Ethiopia by a goat herder named Kaldi in the 9th century. While tending his goats, Kaldi noticed that his animals became unusually energetic after eating the red berries from a certain bush. Curious, he tried the berries himself and experienced a similar burst of energy.

## The Coffee Ceremony Ritual

The traditional Ethiopian coffee ceremony is a beautiful and elaborate process that typically takes about an hour to complete. Here's what makes it special:

### 1. Preparation
Fresh green coffee beans are carefully selected and roasted over a small fire. The roasting process fills the air with an intoxicating aroma that signals the beginning of something special.

### 2. Grinding
The roasted beans are then ground using a traditional mortar and pestle. This manual process ensures that each bean is perfectly ground to release its full flavor potential.

### 3. Brewing
The ground coffee is then brewed in a special pot called a "jebena." The coffee is brought to a boil three times, each boiling representing a different stage of life: the first for passion, the second for love, and the third for indifference.

### 4. Serving
The coffee is served in small cups called "cini." It's traditional to drink three rounds of coffee during a ceremony, each round having a slightly different flavor profile.

## At Emare Hotel

We honor this beautiful tradition by offering authentic coffee ceremonies in our lounge area. Our experienced baristas use traditional Ethiopian techniques alongside modern equipment to create the perfect cup of coffee.

Whether you're joining us for a morning ritual or an afternoon gathering, our coffee ceremony provides a unique opportunity to connect with Ethiopian culture and create lasting memories.

*Experience the warmth of Ethiopian hospitality—one cup at a time.*
    `,
    author: ' Fitsum Enunu',
    date: '2024-11-25',
    readTime: 5,
    category: 'Culture',
    tags: ['Coffee', 'Culture', 'Tradition'],
    image: '/api/placeholder/800/400',
    featured: true
  },
  {
    id: '2',
    title: 'Luxury Redefined: Our New Executive Suites',
    excerpt: 'Take a tour of our newly renovated executive suites featuring modern amenities and traditional Ethiopian design elements.',
    content: `
# Luxury Redefined: Our New Executive Suites

We're excited to introduce our newly renovated executive suites, where modern luxury meets traditional Ethiopian elegance. These suites represent the perfect blend of contemporary comfort and cultural authenticity.

## Design Philosophy

Our executive suites combine the best of both worlds—cutting-edge amenities with design elements inspired by Ethiopia's rich cultural heritage. Every detail has been carefully considered to create spaces that are both functional and soul-stirring.

## Key Features

### Spacious Living Areas
Each suite features a separate living room and bedroom, providing ample space for work and relaxation. Floor-to-ceiling windows offer breathtaking views of Addis Ababa.

### Ethiopian-Inspired Design
Traditional Ethiopian textiles, handcrafted furniture, and local artwork create an atmosphere that's uniquely Ethiopian while remaining universally appealing.

### State-of-the-Art Technology
- High-speed internet throughout
- Smart home controls
- 55-inch 4K televisions
- Premium sound systems

### World-Class Amenities
- King-sized beds with luxury linens
- Rainforest showers and deep soaking tubs
- 24-hour concierge service
- Private balconies with city views

## The Experience

Staying in one of our executive suites isn't just about luxury—it's about experiencing Ethiopia in a way that's both modern and authentic. Whether you're here for business or pleasure, our suites provide the perfect base for your Ethiopian adventure.

*Book your stay today and experience luxury redefined.*
    `,
    author: 'Sarah Mengistu',
    date: '2024-11-20',
    readTime: 4,
    category: 'Accommodation',
    tags: ['Suites', 'Luxury', 'Renovation'],
    image: '/api/placeholder/800/400',
    featured: false
  }
];

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <HotelNavbar />
        <main className="pt-16 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist.</p>
            <Button asChild>
              <Link to="/blog">Back to Blog</Link>
            </Button>
          </div>
        </main>
        <HotelFooter />
      </div>
    );
  }

  const shareUrl = window.location.href;
  const shareText = `Check out this article: ${post.title}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <HotelNavbar />

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative">
          <div className="h-64 sm:h-80 lg:h-96 relative overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="container-responsive text-center text-white">
              <Link
                to="/blog"
                className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Link>

              <Badge className="mb-4 bg-white/20 text-white border-white/30">
                {post.category}
              </Badge>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 max-w-4xl mx-auto">
                {post.title}
              </h1>

              <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-6">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-center gap-6 text-sm text-white/80">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{post.readTime} min read</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 sm:py-20">
          <div className="container-responsive">
            <div className="max-w-4xl mx-auto">
              {/* Article Meta */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <Badge variant="outline">{post.category}</Badge>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime} min read</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleShare}>
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm">
                    <Heart className="h-4 w-4 mr-2" />
                    Like
                  </Button>
                </div>
              </div>

              {/* Article Content */}
              <Card className="mb-8">
                <CardContent className="p-8">
                  <div
                    className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary"
                    dangerouslySetInnerHTML={{
                      __html: post.content.replace(/\n/g, '<br />').replace(/^# (.+)$/gm, '<h1>$1</h1>').replace(/^## (.+)$/gm, '<h2>$1</h2>').replace(/^### (.+)$/gm, '<h3>$1</h3>').replace(/\*(.+?)\*/g, '<em>$1</em>')
                    }}
                  />
                </CardContent>
              </Card>

              {/* Tags */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-sm">
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator className="my-8" />

              {/* Author Info */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{post.author}</h4>
                      <p className="text-sm text-muted-foreground">Author at Emare Hotel</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Engagement */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button variant="outline">
                    <Heart className="h-4 w-4 mr-2" />
                    Like this article
                  </Button>
                  <Button variant="outline">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Leave a comment
                  </Button>
                </div>

                <Button variant="outline" onClick={handleShare}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <HotelFooter />
    </div>
  );
};

export default BlogPost;