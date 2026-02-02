import { Star, MapPin, Heart, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ImageWithFallback } from '@/components/figma/image-with-fallback';

const featuredVendors = [
  {
    id: 1,
    name: 'Elegance Photography Studio',
    category: 'Photography',
    location: 'Jakarta Selatan',
    rating: 4.9,
    reviews: 127,
    image: 'https://images.unsplash.com/photo-1722872112546-936593441be8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBlbGVnYW50fGVufDF8fHx8MTc1ODc3NzE5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'Rp 5.000.000',
    featured: true,
  },
  {
    id: 2,
    name: 'Grandeur Wedding Venue',
    category: 'Venue',
    location: 'Bandung',
    rating: 4.8,
    reviews: 95,
    image: 'https://images.unsplash.com/photo-1613067532651-7075a620c900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwdmVudWUlMjBkZWNvcmF0aW9ufGVufDF8fHx8MTc1ODc3NzIwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'Rp 15.000.000',
    featured: false,
  },
  {
    id: 3,
    name: 'Royal Catering Services',
    category: 'Catering',
    location: 'Surabaya',
    rating: 4.7,
    reviews: 203,
    image: 'https://images.unsplash.com/photo-1733479189782-0d7d1283d019?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2F0ZXJpbmclMjBmb29kfGVufDF8fHx8MTc1ODcxODY4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 'Rp 200.000/pax',
    featured: true,
  },
];

export function FeaturedVendors() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 bg-[var(--gold-primary)] text-white rounded-full text-sm font-medium mb-6">
            FEATURED VENDORS
          </div>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold mb-6" style={{ color: 'var(--gold-primary)' }}>
            Vendor Unggulan
          </h2>
          <p className="text-lg text-[var(--charcoal)] max-w-2xl mx-auto font-medium">
            Vendor pilihan dengan rating tertinggi dan ulasan terbaik dari pasangan yang telah menikah
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredVendors.map((vendor) => (
            <Card key={vendor.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-200 bg-white">
              <div className="relative">
                <ImageWithFallback
                  src={vendor.image || "/placeholder.svg"}
                  alt={vendor.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Featured Badge */}
                {vendor.featured && (
                  <Badge className="absolute top-4 left-4 bg-[var(--gold-primary)] hover:bg-[var(--gold-accent)]">
                    Featured
                  </Badge>
                )}
                
                {/* Favorite Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 right-4 bg-white/80 hover:bg-white text-[var(--gold-primary)] rounded-full p-2"
                >
                  <Heart className="h-4 w-4" />
                </Button>

                {/* View Button - appears on hover */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button className="bg-[var(--gold-primary)] hover:bg-[var(--gold-accent)]">
                    <Eye className="h-4 w-4 mr-2" />
                    Lihat Detail
                  </Button>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-3">
                  <div>
                    <h3 className="font-bold text-[var(--foreground)] group-hover:text-[var(--gold-primary)] transition-colors">
                      {vendor.name}
                    </h3>
                    <Badge variant="outline" className="mt-1 text-xs border-[var(--gold-primary)] text-[var(--gold-primary)]">
                      {vendor.category}
                    </Badge>
                  </div>

                  <div className="flex items-center text-sm text-[var(--foreground)]/70">
                    <MapPin className="h-4 w-4 mr-1" />
                    {vendor.location}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-1 fill-current" />
                      <span className="font-semibold text-[var(--foreground)]">{vendor.rating}</span>
                      <span className="text-sm text-[var(--foreground)]/70 ml-1">({vendor.reviews})</span>
                    </div>
                    <div className="font-bold text-[var(--gold-primary)]">
                      {vendor.price}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button 
                      className="flex-1 bg-[var(--gold-primary)] hover:bg-[var(--gold-accent)]"
                      size="sm"
                    >
                      Konsultasi
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex-1 border-[var(--gold-primary)] text-[var(--gold-primary)] hover:bg-[var(--gold-primary)] hover:text-white bg-transparent"
                      size="sm"
                    >
                      Chat
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-[var(--black-elegant)] text-[var(--black-elegant)] hover:bg-[var(--black-elegant)] hover:text-white font-semibold tracking-wide transition-all duration-300 shadow-elegant px-8 bg-transparent"
          >
            Lihat Semua Vendor
          </Button>
        </div>
      </div>
    </section>
  );
}
