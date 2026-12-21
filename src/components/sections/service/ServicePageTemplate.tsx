import type { ReactNode } from "react";
import type { ServicePageContent } from "@/types";
import { AwardsRow } from "./AwardsRow";
import { ClientLogoMarquee } from "./ClientLogoMarquee";
import { FeatureCards } from "./FeatureCards";
import { FeaturedOnStrip } from "./FeaturedOnStrip";
import { FeatureGrid } from "./FeatureGrid";
import { FloatingLeadWidgets } from "./FloatingLeadWidgets";
import { ServiceAccordions } from "./ServiceAccordions";
import { ServiceHero } from "./ServiceHero";
import { StatsCounter } from "./StatsCounter";
import { TestimonialSlider } from "./TestimonialSlider";
import { WhyChooseUs } from "./WhyChooseUs";

export interface ServicePageTemplateProps {
  service: ServicePageContent;
  children?: ReactNode;
}

export function ServicePageTemplate({
  service,
  children,
}: ServicePageTemplateProps) {
  return (
    <main className="flex-1">
      <ServiceHero
        breadcrumb={service.breadcrumb}
        currentPath={service.canonicalPath}
        hero={service.hero}
      />

      <FeaturedOnStrip
        headingPrefix={service.featuredOn.headingPrefix}
        headingHighlight={service.featuredOn.headingHighlight}
        logos={service.featuredOn.logos}
      />

      <FeatureCards
        heading={service.threeFeatures.heading}
        items={service.threeFeatures.items}
      />

      <ClientLogoMarquee
        heading={service.clients.heading}
        logos={service.clients.logos}
      />

      <StatsCounter stats={service.stats} />

      <FeatureGrid
        heading={service.featuresGrid.heading}
        intro={service.featuresGrid.intro}
        items={service.featuresGrid.items}
      />

      <WhyChooseUs
        heading={service.whyChooseUs.heading}
        intro={service.whyChooseUs.intro}
        items={service.whyChooseUs.items}
        imageSrc={service.whyChooseUs.imageSrc}
        imageAlt={service.whyChooseUs.imageAlt}
      />

      <AwardsRow
        heading={service.awards.heading}
        intro={service.awards.intro}
        badges={service.awards.badges}
      />

      <TestimonialSlider
        heading={service.testimonials.heading}
        intro={service.testimonials.intro}
        items={service.testimonials.items}
      />

      <ServiceAccordions groups={service.accordions} />

      {children}

      <FloatingLeadWidgets />
    </main>
  );
}
