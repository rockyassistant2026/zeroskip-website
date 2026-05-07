import { HeroSection } from '@/components/sections/HeroSection'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { SocialProof } from '@/components/sections/SocialProof'
import { CTASection } from '@/components/sections/CTASection'
import { FAQSection } from '@/components/sections/FAQSection'
import { Footer } from '@/components/layout/Footer'

export default function Home() {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <HowItWorks />
      <SocialProof />
      <CTASection />
      <FAQSection />
      <Footer />
    </main>
  )
}
