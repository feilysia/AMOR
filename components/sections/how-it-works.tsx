import { Search, Users, Calendar, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const steps = [
  {
    step: '01',
    title: 'Cari & Filter',
    description: 'Gunakan sistem pencarian canggih kami untuk menemukan vendor yang sesuai dengan budget dan preferensi Anda.',
    icon: Search,
    bgColor: 'linear-gradient(to right, var(--gold-primary), var(--gold-accent))',
  },
  {
    step: '02',
    title: 'Konsultasi Personal',
    description: 'Dapatkan konsultasi gratis dengan vendor pilihan Anda melalui chat, video call, atau bertemu langsung.',
    icon: Users,
    bgColor: 'linear-gradient(to right, var(--gold-accent), var(--bronze))',
  },
  {
    step: '03',
    title: 'Booking & Jadwal',
    description: 'Atur jadwal pertemuan, negosiasi harga, dan lakukan booking dengan sistem pembayaran yang aman.',
    icon: Calendar,
    bgColor: 'linear-gradient(to right, var(--bronze), var(--gold-secondary))',
  },
  {
    step: '04',
    title: 'Pernikahan Impian',
    description: 'Nikmati hari pernikahan yang sempurna dengan vendor terpercaya yang telah Anda pilih.',
    icon: Heart,
    bgColor: 'linear-gradient(to right, var(--gold-secondary), var(--gold-primary))',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-[var(--cream)] relative">
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 bg-[var(--black-elegant)] text-[var(--gold-primary)] rounded-full text-sm font-medium mb-6">
            HOW IT WORKS
          </div>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-[var(--gold-primary)] mb-6">
            Cara Kerja AMOR
          </h2>
          <p className="text-lg text-[var(--charcoal)] max-w-2xl mx-auto font-medium">
            Empat langkah sederhana untuk menemukan vendor pernikahan terbaik dan mewujudkan pernikahan impian Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <Card 
                key={step.step}
                className="relative group hover:shadow-elegant transition-all duration-300 border border-gray-200 hover:border-[var(--gold-primary)]/50 bg-white/90 backdrop-blur-sm"
              >
                <CardContent className="p-8 text-center">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-lg" style={{ background: step.bgColor }}>
                      {step.step}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 mt-4 group-hover:scale-110 transition-transform duration-300" style={{ background: step.bgColor }}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="font-bold text-[var(--foreground)] mb-3 group-hover:text-[var(--gold-primary)] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[var(--foreground)]/70 leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 transform -translate-y-1/2" style={{ background: 'linear-gradient(to right, var(--gold-primary), var(--gold-accent))' }}></div>
                )}
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 p-10 rounded-2xl shadow-elegant relative overflow-hidden" style={{ background: 'linear-gradient(to right, var(--black-elegant), var(--charcoal), var(--black-soft))' }}>
          {/* Elegant gold accent */}
          <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(to right, var(--gold-primary), var(--gold-secondary), var(--gold-accent))' }}></div>
          
          <h3 className="font-playfair text-3xl lg:text-4xl font-bold mb-6" style={{ background: 'linear-gradient(to right, var(--gold-primary), var(--gold-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Siap Memulai Perjalanan Pernikahan Anda?
          </h3>
          <p className="text-gray-300 mb-8 max-w-md mx-auto text-lg">
            Bergabunglah dengan ribuan pasangan yang telah mempercayai AMOR untuk hari spesial mereka.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="text-white px-10 py-4 rounded-lg font-semibold transition-all shadow-elegant tracking-wide" style={{ background: 'linear-gradient(to right, var(--gold-primary), var(--gold-secondary))' }}>
              Mulai Sekarang
            </button>
            <button className="border-2 border-[var(--gold-primary)] text-[var(--gold-primary)] hover:bg-[var(--gold-primary)] hover:text-white px-10 py-4 rounded-lg font-semibold transition-all tracking-wide">
              Pelajari Lebih Lanjut
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
