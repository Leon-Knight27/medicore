import { AppointmentCtaSection } from "@/components/home/appointment-cta-section";
import { ContactSection } from "@/components/home/contact-section";
import { DepartmentsSection } from "@/components/home/departments-section";
import { FacilitiesSection } from "@/components/home/facilities-section";
import { FeaturedDoctorsSection } from "@/components/home/featured-doctors-section";
import { HeroSection } from "@/components/home/hero-section";
import { PopularServicesSection } from "@/components/home/popular-services-section";
import { PricingPreviewSection } from "@/components/home/pricing-preview-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DepartmentsSection />
      <FeaturedDoctorsSection />
      <PopularServicesSection />
      <PricingPreviewSection />
      <FacilitiesSection />
      <AppointmentCtaSection />
      <ContactSection />
    </>
  );
}
