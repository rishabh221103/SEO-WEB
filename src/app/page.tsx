import {
  AdditionalServicesTabsSection,
  BlogResourcesSection,
  ClientReviewsSection,
  ClientsAndStatsSection,
  ComprehensiveServicesSection,
  FaqSection,
  GrowthPackagesSection,
  HeroSection,
  ProcessSection,
  QuoteAndLeadFormsSection,
  TopReasonsAndCaseStudiesSection,
  WhyChooseAndAwardsSection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <main className="flex-1">
      <HeroSection />
      <GrowthPackagesSection />
      <ClientsAndStatsSection />
      <ComprehensiveServicesSection />
      <WhyChooseAndAwardsSection />
      <ClientReviewsSection />
      <AdditionalServicesTabsSection />
      <ProcessSection />
      <TopReasonsAndCaseStudiesSection />
      <FaqSection />
      <BlogResourcesSection />
      <QuoteAndLeadFormsSection />
    </main>
  );
}
