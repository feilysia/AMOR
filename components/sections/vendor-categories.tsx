import { 
  Camera, 
  MapPin, 
  Utensils, 
  Palette, 
  Sparkles, 
  Music, 
  CreditCard, 
  Gift, 
  Car,
  Wallet
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const categories = [
  { name: 'Venue', icon: MapPin, bgColor: 'linear-gradient(to right, var(--gold-primary), var(--gold-accent))' },
  { name: 'Catering', icon: Utensils, bgColor: 'linear-gradient(to right, var(--gold-accent), var(--bronze))' },
  { name: 'Photography', icon: Camera, bgColor: 'linear-gradient(to right, var(--bronze), var(--gold-secondary))' },
  { name: 'Decoration', icon: Palette, bgColor: 'linear-gradient(to right, var(--gold-secondary), var(--gold-primary))' },
  { name: 'MUA', icon: Sparkles, bgColor: 'linear-gradient(to right, var(--gold-primary), var(--gold-accent))' },
  { name: 'Entertainment', icon: Music, bgColor: 'linear-gradient(to right, var(--gold-accent), var(--bronze))' },
  { name: 'Financial Services', icon: CreditCard, bgColor: 'linear-gradient(to right, var(--bronze), var(--gold-secondary))' },
  { name: 'Gifts', icon: Gift, bgColor: 'linear-gradient(to right, var(--gold-secondary), var(--gold-primary))' },
  { name: 'Transport', icon: Car, bgColor: 'linear-gradient(to right, var(--gold-primary), var(--gold-accent))' },
  { name: 'E-Wallet', icon: Wallet, bgColor: 'linear-gradient(to right, var(--gold-accent), var(--bronze))' },
];

export function VendorCategories() {
  return (
    <section id="vendors" className="py-20 bg-gradient-to-b from-white to-[var(--smoke)] relative">
      {/* Elegant background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-20 left-20 w-64 h-64 border border-[var(--black-elegant)] rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-[var(--gold-primary)] rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 bg-[var(--black-elegant)] text-[var(--gold-primary)] rounded-full text-sm font-medium mb-6 shadow-elegant">
            VENDOR CATEGORIES
          </div>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold mb-6" style={{ background: 'linear-gradient(to right, var(--gold-primary), var(--gold-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Kategori Vendor
          </h2>
          <p className="text-lg text-[var(--charcoal)] max-w-2xl mx-auto font-medium">
            Temukan berbagai vendor pernikahan terpercaya untuk setiap kebutuhan hari spesial Anda dengan standar kualitas tertinggi
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={category.name}
                className="group cursor-pointer hover:shadow-elegant transition-all duration-300 border border-gray-200 hover:border-[var(--gold-primary)]/50 bg-white/80 backdrop-blur-sm"
              >
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg" style={{ background: category.bgColor }}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-[var(--black-elegant)] group-hover:text-[var(--gold-primary)] transition-colors">
                    {category.name}
                  </h3>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
