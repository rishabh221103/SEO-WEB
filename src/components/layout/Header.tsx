"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Container } from "@/components/ui";
import { navigationData } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { MegaMenu } from "./MegaMenu";

export function Header() {
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenuId(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleMobileSection = (id: string) => {
    setExpandedMobileId((prev) => (prev === id ? null : id));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle bg-white">
      <Container className="flex h-20 items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label={siteConfig.name}
        >
          <img
            src="/images/rbs/rbs_compressed_logo.png"
            alt={siteConfig.name}
            className="h-11 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigationData.mainNav.map((item) => {
            const isOpen = activeMenuId === item.id;
            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => {
                  if (item.hasMegaMenu) setActiveMenuId(item.id);
                }}
                onMouseLeave={() => {
                  if (item.hasMegaMenu) setActiveMenuId(null);
                }}
              >
                {item.hasMegaMenu ? (
                  <>
                    {item.href === "/branding" ? (
                      <Link
                        href={item.href}
                        onClick={() => setActiveMenuId(null)}
                        className={`inline-flex items-center gap-1 px-3 py-2 text-[15px] font-medium transition-colors ${
                          isOpen
                            ? "text-brand-accent"
                            : "text-brand-navy hover:text-brand-accent"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-text-subtle transition-transform duration-150 ${
                            isOpen ? "rotate-180 text-brand-accent" : ""
                          }`}
                        />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setActiveMenuId((prev) =>
                            prev === item.id ? null : item.id
                          )
                        }
                        className={`inline-flex items-center gap-1 px-3 py-2 text-[15px] font-medium transition-colors ${
                          isOpen
                            ? "text-brand-accent"
                            : "text-brand-navy hover:text-brand-accent"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-text-subtle transition-transform duration-150 ${
                            isOpen ? "rotate-180 text-brand-accent" : ""
                          }`}
                        />
                      </button>
                    )}
                    <MegaMenu
                      item={item}
                      isOpen={isOpen}
                      onClose={() => setActiveMenuId(null)}
                    />
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex items-center px-3 py-2 text-[15px] font-medium text-brand-navy transition-colors hover:text-brand-accent"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Phone Button + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={siteConfig.contact.phoneHref}
            className="hidden items-center gap-2 rounded-sm border border-brand-accent px-4 py-2.5 text-sm font-semibold text-brand-accent transition-colors hover:bg-brand-accent hover:text-white sm:inline-flex"
          >
            <Phone className="h-4 w-4 fill-current" />
            <span>{siteConfig.contact.phone}</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-brand-navy transition-colors hover:bg-surface-slate lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-border-subtle bg-white shadow-card-hover lg:hidden">
          <Container className="py-4">
            <nav aria-label="Mobile navigation" className="space-y-1">
              {navigationData.mainNav.map((item) => {
                const hasSubmenu = Boolean(
                  (item.groups && item.groups.length > 0) ||
                    (item.items && item.items.length > 0)
                );
                const isExpanded = expandedMobileId === item.id;

                if (!hasSubmenu) {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-2.5 text-base font-medium text-brand-navy hover:bg-surface-slate"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleMobileSection(item.id)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-base font-medium text-brand-navy hover:bg-surface-slate"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isExpanded ? "rotate-180 text-brand-accent" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="ml-3 space-y-3 border-l-2 border-border-subtle py-2 pl-3">
                        {item.groups?.map((group) => (
                          <div key={group.title} className="space-y-1">
                            <p className="px-2 text-xs font-bold uppercase tracking-wider text-brand-accent">
                              {group.title}
                            </p>
                            {group.items.map((link) => (
                              <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-md px-2 py-1.5 text-sm font-medium text-text-muted hover:bg-surface-slate hover:text-brand-navy"
                              >
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        ))}

                        {item.items?.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-md px-2 py-1.5 text-sm font-medium text-text-muted hover:bg-surface-slate hover:text-brand-navy"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="mt-4 border-t border-border-subtle pt-4">
              <a
                href={siteConfig.contact.phoneHref}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-sm border border-brand-accent px-4 py-2.5 text-sm font-semibold text-brand-accent transition-colors hover:bg-brand-accent hover:text-white"
              >
                <Phone className="h-4 w-4 fill-current" />
                <span>{siteConfig.contact.phone}</span>
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
