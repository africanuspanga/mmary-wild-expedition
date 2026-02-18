import HeroSection from "@/components/hero-section"
import IntroSection from "@/components/intro-section"
import TrustBadges from "@/components/trust-badges"
import TopExperiences from "@/components/top-experiences"
import FeaturedDestinations from "@/components/featured-destinations"
import WhyChooseUs from "@/components/why-choose-us"
import Testimonials from "@/components/testimonials"
import CTASection from "@/components/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <TrustBadges />
      <TopExperiences />
      <FeaturedDestinations />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </>
  )
}
