import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Utensils, Camera, Palette, Gift, Music, Briefcase, Truck, Wallet, Heart } from 'lucide-react';

const categories = [
  { name: 'Venue', icon: MapPin, bgColor: 'linear-gradient(135deg, #f59e0b, #d97706)' },
  { name: 'Catering', icon: Utensils, bgColor: 'linear-gradient(135deg, #d97706, #b45309)' },
  { name: 'Photography', icon: Camera, bgColor: 'linear-gradient(135deg, #fb923c, #ea580c)' },
  { name: 'Decoration', icon: Palette, bgColor: 'linear-gradient(135deg, #fbbf24, #f59e0b)' },
  { name: 'MUA', icon: Heart, bgColor: 'linear-gradient(135deg, #fcd34d, #fbbf24)' },
  { name: 'Entertainment', icon: Music, bgColor: 'linear-gradient(135deg, #f59e0b, #d97706)' },
  { name: 'Financial Services', icon: Briefcase, bgColor: 'linear-gradient(135deg, #ea580c, #c2410c)' },
  { name: 'Gifts', icon: Gift, bgColor: 'linear-gradient(135deg, #fcd34d, #fbbf24)' },
  { name: 'Transport', icon: Truck, bgColor: 'linear-gradient(135deg, #d97706, #b45309)' },
  { name: 'E-Wallet', icon: Wallet, bgColor: 'linear-gradient(135deg, #b45309, #92400e)' },
];

export function CategoriesDisplay() {
  return (
    <section className="py-20 bg-gray-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 bg-[var(--black-elegant)] text-[var(--gold-primary)] rounded-full text-sm font-medium mb-6">
            VENDOR CATEGORIES
          </div>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-[var(--gold-primary)] mb-6">
            Kategori Vendor
          </h2>
          <p className="text-lg text-[var(--charcoal)] max-w-2xl mx-auto font-medium">
            Temukan berbagai vendor pernikahan terpercaya untuk setiap kebutuhan hari spesial Anda dengan standar kualitas tertinggi
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card 
                key={category.name}
                className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-0 bg-white hover:bg-gray-50 cursor-pointer"
              >
                <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{ background: category.bgColor }}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-[var(--foreground)] group-hover:text-[var(--gold-primary)] transition-colors">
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
