import { Hero } from '@/components/sections/hero'
import { CategoriesDisplay } from '@/components/sections/categories-display'
import { HowItWorks } from '@/components/sections/how-it-works'
import { FeaturedVendors } from '@/components/sections/featured-vendors'
import { CTASection } from '@/components/sections/cta-section'
import { Footer } from '@/components/sections/footer'

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <CategoriesDisplay />
      <HowItWorks />
      <FeaturedVendors />
      <CTASection />
      <Footer />
    </main>
  )
}
