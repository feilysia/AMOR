import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="bg-[var(--black-elegant)] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(to right, var(--gold-primary), var(--gold-secondary), var(--gold-accent))' }}></div>
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Image
                src="/ring-logo.png"
                alt="AMOR Logo"
                width={64}
                height={64}
                className="h-16 w-16 object-contain"
              />
              <h3 className="font-playfair text-3xl font-bold" style={{ background: 'linear-gradient(to right, var(--gold-primary), var(--gold-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>AMOR</h3>
            </div>
            <p className="text-white/80 leading-relaxed">
              Platform terpercaya untuk menemukan vendor pernikahan terbaik. 
              Wujudkan pernikahan impian Anda bersama kami.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[var(--gold-light)] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-[var(--gold-light)] transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-[var(--gold-light)] transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Menu</h4>
            <ul className="space-y-2">
              <li>
                <a href="#vendors" className="text-white/80 hover:text-white transition-colors">
                  Vendor
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-white/80 hover:text-white transition-colors">
                  Cara Kerja
                </a>
              </li>
              <li>
                <a href="#about" className="text-white/80 hover:text-white transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/80 hover:text-white transition-colors">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          {/* Vendor Categories */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Kategori Vendor</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors">
                  Photography
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors">
                  Venue
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors">
                  Catering
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors">
                  Decoration
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors">
                  Lihat Semua
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Hubungi Kami</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-0.5 text-white/80" />
                <div>
                  <p className="text-white/80">
                    Politeknik Elektronika Negeri Surabaya<br />
                    Surabaya
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-white/80" />
                <p className="text-white/80">+62 89514291705</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-white/80" />
                <p className="text-white/80">hello@amor.wedding</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                Syarat & Ketentuan
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                Kebijakan Privasi
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                FAQ
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
