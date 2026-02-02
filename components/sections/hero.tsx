import { Search, Star, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ImageWithFallback } from '@/components/figma/image-with-fallback';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative bg-white pt-32 pb-24 overflow-hidden">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--black-elegant)] text-white h-20 flex items-center">
        <div className="container mx-auto px-4 flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <Image
              src="/ring-logo.png"
              alt="AMOR Logo"
              width={64}
              height={64}
              className="h-16 w-16 object-contain"
            />
            <span className="font-playfair text-2xl font-bold text-[var(--gold-primary)]">AMOR</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#vendor" className="text-gray-300 hover:text-[var(--gold-primary)] transition">Vendor</a>
            <a href="#cara-kerja" className="text-gray-300 hover:text-[var(--gold-primary)] transition">Cara Kerja</a>
            <a href="#tentang" className="text-gray-300 hover:text-[var(--gold-primary)] transition">Tentang</a>
            <a href="#kontak" className="text-gray-300 hover:text-[var(--gold-primary)] transition">Kontak</a>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-gray-800 rounded-full px-4 py-2">
              <Search className="h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari vendor..."
                className="bg-transparent outline-none text-sm text-gray-300 placeholder:text-gray-600 w-32 ml-2"
              />
            </div>
            <Button variant="ghost" className="text-gray-300 hover:text-white">Masuk</Button>
            <Button className="bg-[var(--gold-primary)] text-[var(--black-elegant)] hover:bg-[var(--gold-secondary)] font-semibold">Daftar</Button>
          </div>
        </div>
      </nav>
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-12">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="font-playfair text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-[var(--gold-primary)]">Pernikahan Impian</span>
                <span className="block text-[var(--black-elegant)] mt-2">Dimulai Dari Sini</span>
              </h1>
              <p className="text-lg text-[var(--charcoal)] max-w-lg font-medium leading-relaxed">
                Platform terpercaya untuk menemukan vendor pernikahan terbaik. 
                Dari venue hingga fotografer, kami membantu mewujudkan hari spesial Anda dengan elegance.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-6 w-6 text-[var(--gold-primary)] mr-2" />
                  <span className="text-2xl font-bold text-[var(--gold-primary)]">1000+</span>
                </div>
                <p className="text-sm text-[var(--foreground)]/70">Vendor Terpercaya</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Star className="h-6 w-6 text-[var(--gold-primary)] mr-2" />
                  <span className="text-2xl font-bold text-[var(--gold-primary)]">4.8</span>
                </div>
                <p className="text-sm text-[var(--foreground)]/70">Rating Rata-rata</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Award className="h-6 w-6 text-[var(--gold-primary)] mr-2" />
                  <span className="text-2xl font-bold text-[var(--gold-primary)]">5000+</span>
                </div>
                <p className="text-sm text-[var(--foreground)]/70">Pernikahan Sukses</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="text-white shadow-elegant font-semibold tracking-wide"
                style={{ background: 'linear-gradient(to right, var(--gold-primary), var(--gold-secondary))' }}
              >
                <Search className="h-5 w-5 mr-2" />
                Cari Vendor Sekarang
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-[var(--black-elegant)] text-[var(--black-elegant)] hover:bg-[var(--black-elegant)] hover:text-white font-semibold tracking-wide transition-all duration-300 bg-transparent"
              >
                Konsultasi Gratis
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1724812773350-a7d0bf664417?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NTg3MTY4ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Elegant wedding couple"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(212, 175, 55, 0.2), transparent)' }}></div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute -top-6 -right-6 bg-[var(--gold-primary)] text-white p-4 rounded-full shadow-lg">
              <Award className="h-8 w-8" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
