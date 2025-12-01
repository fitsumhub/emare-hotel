import React, { useState, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { X, ChevronLeft, ChevronRight, Camera, MapPin, Calendar } from 'lucide-react';

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  title: string;
  description: string;
  location?: string;
  date?: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: '1',
    src: '/api/placeholder/600/400',
    alt: 'Luxury hotel room',
    category: 'rooms',
    title: 'Executive Suite',
    description: 'Spacious suite with panoramic city views and premium amenities',
    location: 'Bole, Addis Ababa'
  },
  {
    id: '2',
    src: '/api/placeholder/600/400',
    alt: 'Restaurant dining area',
    category: 'dining',
    title: 'Main Restaurant',
    description: 'Authentic Ethiopian cuisine served in elegant surroundings',
    location: 'Ground Floor'
  },
  {
    id: '3',
    src: '/api/placeholder/600/400',
    alt: 'Hotel lobby',
    category: 'facilities',
    title: 'Grand Lobby',
    description: 'Welcoming entrance with traditional Ethiopian design elements',
    location: 'Main Entrance'
  },
  {
    id: '4',
    src: '/api/placeholder/600/400',
    alt: 'Spa treatment room',
    category: 'spa',
    title: 'Serenity Spa',
    description: 'Relaxing spa treatments using traditional Ethiopian herbs',
    location: 'Spa Wing'
  },
  {
    id: '5',
    src: '/api/placeholder/600/400',
    alt: 'Conference room',
    category: 'meetings',
    title: 'Conference Center',
    description: 'Modern facilities for business meetings and events',
    location: 'Business Center'
  },
  {
    id: '6',
    src: '/api/placeholder/600/400',
    alt: 'Swimming pool',
    category: 'facilities',
    title: 'Rooftop Pool',
    description: 'Infinity pool with stunning city skyline views',
    location: 'Rooftop Terrace'
  },
  {
    id: '7',
    src: '/api/placeholder/600/400',
    alt: 'Traditional coffee ceremony',
    category: 'culture',
    title: 'Coffee Ceremony',
    description: 'Experience traditional Ethiopian coffee culture',
    location: 'Lounge Area'
  },
  {
    id: '8',
    src: '/api/placeholder/600/400',
    alt: 'Wedding reception',
    category: 'events',
    title: 'Wedding Venue',
    description: 'Perfect setting for memorable celebrations',
    location: 'Garden Pavilion'
  }
];

const categories = [
  { id: 'all', label: 'All', icon: Camera },
  { id: 'rooms', label: 'Rooms', icon: null },
  { id: 'dining', label: 'Dining', icon: null },
  { id: 'facilities', label: 'Facilities', icon: null },
  { id: 'spa', label: 'Spa', icon: null },
  { id: 'events', label: 'Events', icon: null }
];

export const ImageGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = useCallback((image: GalleryImage, index: number) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedImage(null);
  }, []);

  const navigateImage = useCallback((direction: 'prev' | 'next') => {
    if (!selectedImage) return;

    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    let newIndex;

    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1;
    } else {
      newIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0;
    }

    setSelectedImage(filteredImages[newIndex]);
    setCurrentImageIndex(newIndex);
  }, [selectedImage, filteredImages]);

  return (
    <section id="gallery" className="section-shell bg-gradient-to-b from-background to-muted/30">
      <div className="section-inner">
        <div className="section-header fade-in">
          <h2 className="section-title bg-gradient-coffee bg-clip-text text-transparent">
            Our Gallery
          </h2>
          <p className="section-subtitle">
            Explore the beauty and elegance of Emare Hotel through our curated collection of images
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8 sm:mb-12 px-4">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className="transition-all duration-200 text-xs sm:text-sm px-3 sm:px-4"
            >
              {category.icon && <category.icon className="h-4 w-4 mr-2" />}
              {category.label}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid-responsive gap-responsive">
          {filteredImages.map((image, index) => (
            <Card key={image.id} className="group overflow-hidden hover-lift cursor-pointer" onClick={() => openLightbox(image, index)}>
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-48 sm:h-56 object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                  {/* Overlay Info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-semibold text-sm mb-1">{image.title}</h3>
                    <p className="text-white/80 text-xs line-clamp-2">{image.description}</p>
                    {image.location && (
                      <div className="flex items-center gap-1 mt-2 text-white/70 text-xs">
                        <MapPin className="h-3 w-3" />
                        <span>{image.location}</span>
                      </div>
                    )}
                  </div>

                  {/* Category Badge */}
                  <Badge className="absolute top-3 left-3 bg-white/90 text-black hover:bg-white">
                    {image.category}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Lightbox */}
        <Dialog open={!!selectedImage} onOpenChange={closeLightbox}>
          <DialogContent className="max-w-4xl w-full h-full max-h-[90vh] p-0 bg-black/95">
            {selectedImage && (
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Close Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
                  onClick={closeLightbox}
                >
                  <X className="h-6 w-6" />
                </Button>

                {/* Navigation Buttons */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 text-white hover:bg-white/20"
                  onClick={() => navigateImage('prev')}
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 text-white hover:bg-white/20"
                  onClick={() => navigateImage('next')}
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>

                {/* Main Image */}
                <div className="max-w-full max-h-full p-8">
                  <img
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>

                {/* Image Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <div className="text-center">
                    <h3 className="text-white text-xl font-semibold mb-2">{selectedImage.title}</h3>
                    <p className="text-white/80 mb-4 max-w-2xl mx-auto">{selectedImage.description}</p>

                    <div className="flex items-center justify-center gap-6 text-white/70 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{selectedImage.location}</span>
                      </div>
                      {selectedImage.date && (
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{selectedImage.date}</span>
                        </div>
                      )}
                      <Badge variant="outline" className="border-white/30 text-white">
                        {selectedImage.category}
                      </Badge>
                    </div>

                    {/* Image Counter */}
                    <div className="mt-4 text-white/60 text-sm">
                      {currentImageIndex + 1} of {filteredImages.length}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Stats */}
        <div className="mt-12 sm:mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Gallery Images</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">6</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Photo Updates</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">4K</div>
              <div className="text-sm text-muted-foreground">Resolution</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

ImageGallery.displayName = 'ImageGallery';