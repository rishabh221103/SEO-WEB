import Link from "next/link";
import type { ReactNode } from "react";
import { AlertTriangle, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui";
import { navigationData } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import type { SocialLink } from "@/types";

function renderSocialIcon(platform: SocialLink["platform"]): ReactNode {
  switch (platform) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
        </svg>
      );
  }
}

export function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300">
      <Container className="py-14 lg:py-16">
        {/* Global Offices + Fraud Notice */}
        <div className="mb-12 rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <Link
              href="/fraud-recruitment-notice"
              className="inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300"
            >
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>{siteConfig.fraudNotice}</span>
            </Link>
            <div className="flex items-center gap-2.5">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/70 text-slate-300 transition-colors hover:border-brand-accent hover:bg-brand-accent hover:text-white"
                >
                  {renderSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.contact.offices.map((office) => (
              <div key={office.id} className="space-y-1.5 text-xs">
                <h5 className="font-heading text-sm font-bold text-white">
                  {office.title}
                </h5>
                <div className="flex items-start gap-2 text-slate-400">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-accent" />
                  <div className="space-y-0.5 leading-relaxed">
                    {office.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {navigationData.footerColumns.map((column) => (
            <div key={column.title} className="space-y-4">
              <h5 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                {column.title}
              </h5>
              <ul className="space-y-2 text-xs">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Support & HR Contacts */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-800 pt-8 md:grid-cols-2">
          <div className="space-y-2 text-xs">
            <h5 className="font-heading text-sm font-bold text-white">Support</h5>
            <div className="flex flex-wrap items-center gap-4 text-slate-300">
              <a
                href={siteConfig.contact.emailHref}
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-brand-accent" />
                {siteConfig.contact.email}
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-brand-accent" />
                {siteConfig.contact.phone} (India)
              </a>
              <a
                href={siteConfig.contact.usaPhoneHref}
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-brand-accent" />
                {siteConfig.contact.usaPhone} (USA)
              </a>
            </div>
          </div>

          <div className="space-y-1.5 text-xs text-slate-400">
            <h5 className="font-heading text-sm font-bold text-white">
              {siteConfig.contact.parentCompany}
            </h5>
            {siteConfig.contact.hrContacts.map((hr) => (
              <p key={hr.region}>
                <span className="font-semibold text-slate-300">{hr.region}:</span>{" "}
                {hr.phone} {hr.email ? `| ${hr.email}` : ""}
              </p>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>{siteConfig.copyrightText}</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/sitemap" className="hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
