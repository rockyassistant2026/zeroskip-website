import { HeroSectionV2 } from '@/components/sections/HeroSectionV2'
import { HowItWorksV2 } from '@/components/sections/HowItWorksV2'
import { SocialProofV2 } from '@/components/sections/SocialProofV2'
import { CTASectionV2 } from '@/components/sections/CTASectionV2'
import { FAQSectionV2 } from '@/components/sections/FAQSectionV2'
import { FooterV2 } from '@/components/layout/FooterV2'

export default function Home() {
  return (
    <main className="overflow-hidden">
      <HeroSectionV2 />
      <HowItWorksV2 />
      <SocialProofV2 />
      <CTASectionV2 />
      <FAQSectionV2 />
      <FooterV2 />
    </main>
  )
}
