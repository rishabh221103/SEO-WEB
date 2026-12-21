import type { NavigationData } from "@/types";

export const navigationData: NavigationData = {
  mainNav: [
    {
      id: "services",
      label: "Services",
      href: "/services",
      hasMegaMenu: true,
      items: [
        { label: "SEO Services", href: "/services/seo" },
        { label: "PR Services", href: "/services/pr" },
        { label: "Social Media Marketing Services", href: "/services/social-media-marketing" },
        { label: "Pay Per Click Management", href: "/services/ppc-management" },
        { label: "Web Design Services", href: "/services/web-design" },
      ],
    },
    {
      id: "ai-marketing",
      label: "Branding",
      href: "/branding",
      hasMegaMenu: false,
    },
    {
      id: "packages",
      label: "Packages",
      href: "/packages",
      hasMegaMenu: true,
      items: [
        { label: "SEO Packages", href: "/packages/seo" },
        { label: "Digital Marketing Packages", href: "/packages/digital-marketing" },
        { label: "PPC Management Packages", href: "/packages/ppc-management" },
        { label: "Social Media Packages", href: "/packages/social-media" },
        { label: "Ecommerce SEO Packages", href: "/packages/ecommerce-seo" },
        { label: "Local SEO Packages", href: "/packages/local-seo" },
      ],
    },
    {
      id: "about-us",
      label: "About Us",
      href: "/about-us",
      hasMegaMenu: true,
      items: [
        { label: "Blog", href: "/blog" },
        { label: "Our Team", href: "/our-team" },
        { label: "Our Clients", href: "/our-clients" },
        { label: "We're Hiring", href: "/careers" },
        { label: "Contact Us", href: "/contact-us" },
      ],
    },
  ],
  footerColumns: [
    {
      title: "Services",
      links: [
        { label: "SEO Services", href: "/services/seo" },
        { label: "PR Services", href: "/services/pr" },
        { label: "Social Media Marketing Services", href: "/services/social-media-marketing" },
        { label: "Pay Per Click Management", href: "/services/ppc-management" },
        { label: "Web Design Services", href: "/services/web-design" },
      ],
    },
    {
      title: "Branding",
      links: [
        { label: "All-in-One Branding", href: "/branding" },
        { label: "Basic – Business Starter", href: "/branding/basic" },
        { label: "Premium – Business Growth", href: "/branding/premium" },
        { label: "Custom – Enterprise Solutions", href: "/branding/custom" },
      ],
    },
    {
      title: "Packages",
      links: [
        { label: "SEO Packages", href: "/packages/seo" },
        { label: "Digital Marketing Packages", href: "/packages/digital-marketing" },
        { label: "PPC Management Packages", href: "/packages/ppc-management" },
        { label: "Social Media Packages", href: "/packages/social-media" },
        { label: "Ecommerce SEO Packages", href: "/packages/ecommerce-seo" },
        { label: "Local SEO Packages", href: "/packages/local-seo" },
      ],
    },
    {
      title: "About & Resources",
      links: [
        { label: "Blog", href: "/blog" },
        { label: "Clients Testimonials", href: "/testimonials" },
        { label: "Our Team", href: "/our-team" },
        { label: "Our Clients", href: "/our-clients" },
        { label: "We're Hiring", href: "/careers" },
        { label: "Contact Us", href: "/contact-us" },
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms" },
        { label: "Refund & Cancellation Policy", href: "/refund-policy" },
      ],
    },
  ],
};
