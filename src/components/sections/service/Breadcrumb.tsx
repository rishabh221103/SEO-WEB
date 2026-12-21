import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/data/siteConfig";
import type { BreadcrumbItem } from "@/types";

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  currentPath: string;
}

export function Breadcrumb({ items, currentPath }: BreadcrumbProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: item.href
        ? `${siteConfig.url}${item.href}`
        : `${siteConfig.url}${currentPath}`,
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-text-subtle">
                    &raquo;
                  </span>
                )}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="text-brand-navy transition-colors hover:text-brand-accent"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-brand-navy">
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
