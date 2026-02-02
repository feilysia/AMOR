import { Button } from '@/components/ui/button';

export function CTASection() {
  return (
    <section className="py-20 bg-[var(--black-elegant)] relative overflow-hidden">
      {/* Gold accent line */}
      <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(to right, var(--gold-primary), var(--gold-secondary), var(--gold-accent))' }}></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="rounded-2xl bg-gradient-to-r from-[var(--black-elegant)] to-[#3a3a3a] border border-[var(--gold-primary)]/20 p-12 text-center">
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-[var(--gold-primary)] mb-6">
            Siap Memulai Perjalanan Pernikahan Anda?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Bergabunglah dengan ribuan pasangan yang telah mempercayai AMOR untuk hari spesial mereka.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-[var(--gold-primary)] text-[var(--black-elegant)] hover:bg-[var(--gold-secondary)] font-semibold"
            >
              Mulai Sekarang
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-[var(--gold-primary)] text-[var(--gold-primary)] hover:bg-[var(--gold-primary)]/10 font-semibold bg-transparent"
            >
              Pelajari Lebih Lanjut
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
