"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { TopNavItem } from "@/types";

export interface MegaMenuProps {
  item: TopNavItem;
  isOpen: boolean;
  onClose: () => void;
}

export function MegaMenu({ item, isOpen, onClose }: MegaMenuProps) {
  const [hoveredChildLabel, setHoveredChildLabel] = useState<string | null>(null);

  const hasGroups = Boolean(item.groups && item.groups.length > 0);
  const hasItems = Boolean(item.items && item.items.length > 0);

  if (!hasGroups && !hasItems) {
    return null;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.14, ease: "easeOut" }}
          className={`absolute left-0 top-full z-50 pt-1 ${
            hasGroups ? "w-[540px]" : "w-72"
          }`}
          role="region"
          aria-label={`${item.label} submenu`}
          onMouseLeave={() => setHoveredChildLabel(null)}
        >
          <div className="border border-slate-200 bg-[#f4f4f4] shadow-card-hover">
            {hasGroups && item.groups && (
              <div className="grid grid-cols-2 gap-6 bg-white p-5">
                {item.groups.map((group) => (
                  <div key={group.title} className="space-y-2.5">
                    {group.href ? (
                      <Link
                        href={group.href}
                        onClick={onClose}
                        className="block font-heading text-xs font-bold uppercase tracking-wider text-brand-accent hover:underline"
                      >
                        {group.title}
                      </Link>
                    ) : (
                      <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-accent">
                        {group.title}
                      </p>
                    )}
                    <ul className="space-y-1">
                      {group.items.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={onClose}
                            className="flex items-center justify-between rounded px-2 py-1 text-sm text-brand-navy transition-colors hover:bg-[#f4f4f4] hover:text-brand-accent"
                          >
                            <span>{link.label}</span>
                            {link.badge && (
                              <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold text-brand-accent">
                                {link.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {!hasGroups && hasItems && item.items && (
              <ul className="divide-y divide-slate-200">
                {item.items.map((link) => {
                  const hasChildren = Boolean(link.children && link.children.length > 0);
                  const isSubOpen = hasChildren && hoveredChildLabel === link.label;

                  return (
                    <li
                      key={link.href}
                      className="relative"
                      onMouseEnter={() =>
                        setHoveredChildLabel(hasChildren ? link.label : null)
                      }
                    >
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-brand-navy transition-colors hover:bg-white hover:text-brand-accent"
                      >
                        <span>{link.label}</span>
                        {hasChildren && (
                          <ChevronRight className="h-4 w-4 shrink-0 text-brand-navy/70" />
                        )}
                      </Link>

                      {isSubOpen && link.children && (
                        <div className="absolute left-full top-0 z-50 w-64 border border-slate-200 bg-[#f4f4f4] shadow-card-hover">
                          <ul className="divide-y divide-slate-200">
                            {link.children.map((subLink) => (
                              <li key={subLink.href}>
                                <Link
                                  href={subLink.href}
                                  onClick={onClose}
                                  className="block px-4 py-2.5 text-sm font-medium text-brand-navy transition-colors hover:bg-white hover:text-brand-accent"
                                >
                                  {subLink.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
