import type { Metadata } from "next"
import HeroSection from "@/components/hero-section"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}
import IntroSection from "@/components/intro-section"
import TrustBadges from "@/components/trust-badges"
import TopExperiences from "@/components/top-experiences"
import FeaturedDestinations from "@/components/featured-destinations"
import WhyChooseUs from "@/components/why-choose-us"
import GalleryPreview from "@/components/gallery-preview"
import GoogleReviews from "@/components/google-reviews"
import TripAdvisorReviews from "@/components/tripadvisor-reviews"
import BookingPlatforms from "@/components/booking-platforms"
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
      <GalleryPreview />
      <GoogleReviews />
      <TripAdvisorReviews />
      <BookingPlatforms />
      <CTASection />
    </>
  )
}
