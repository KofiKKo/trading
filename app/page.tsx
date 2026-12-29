import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { SystemSection } from "@/components/system-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { FeaturesSection } from "@/components/features-section"
import { StatsSection } from "@/components/stats-section"
import { FreeGroupSection } from "@/components/free-group-section"
import { PrivateEnquirySection } from "@/components/private-enquiry-section"
import { BrokerSection } from "@/components/broker-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FAQSection } from "@/components/faq-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <HeroSection />
      <SystemSection />
      <HowItWorksSection />
      <FeaturesSection />
      <StatsSection />
      <FreeGroupSection />
      <PrivateEnquirySection />
      <BrokerSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  )
}
