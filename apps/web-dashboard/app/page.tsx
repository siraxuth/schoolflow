import { Footer } from '@/components/marketing/footer'
import { FeaturesSection } from '@/components/marketing/features'
import { HeroSection } from '@/components/marketing/hero'
import { MarketingNav } from '@/components/marketing/navbar'
import { ProblemSection } from '@/components/marketing/problem'
import { ShowcaseSection } from '@/components/marketing/showcase'
import { TrustSection } from '@/components/marketing/trust'

export default function LandingPage() {
  return (
    <>
      <MarketingNav />
      <main>
        <HeroSection />
        <ProblemSection />
        <FeaturesSection />
        <ShowcaseSection />
        <TrustSection />
      </main>
      <Footer />
    </>
  )
}
