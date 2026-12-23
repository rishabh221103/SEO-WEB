"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Info, ShoppingCart, X } from "lucide-react";
import { Button } from "@/components/ui";

export interface BuyNowOption {
  id: string;
  title: string;
  billingBadge: string;
  price: number;
  summary: string[];
}

export interface BuyNowTriggerProps {
  packageName: string;
  options: BuyNowOption[];
  defaultSelectedId?: string;
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function BuyNowTrigger({
  packageName,
  options,
  defaultSelectedId,
}: BuyNowTriggerProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    defaultSelectedId ? [defaultSelectedId] : options.map((o) => o.id)
  );

  const openModal = () => {
    setSelectedIds(
      defaultSelectedId ? [defaultSelectedId] : options.map((o) => o.id)
    );
    setIsOpen(true);
  };

  const toggleOption = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedOptions = options.filter((opt) => selectedIds.includes(opt.id));
  const totalAmount = selectedOptions.reduce((sum, opt) => sum + opt.price, 0);

  const handleProceed = () => {
    const selectedSummary = selectedOptions
      .map((opt) => `${opt.title} (${formatInr(opt.price)})`)
      .join(", ");

    const params = new URLSearchParams();
    params.set("package", packageName);
    if (selectedSummary) {
      params.set("selected", selectedSummary);
      params.set("total", formatInr(totalAmount));
    }

    setIsOpen(false);
    router.push(`/?${params.toString()}#request-quote`);
  };

  return (
    <>
      <Button
        type="button"
        variant="primary"
        size="sm"
        onClick={openModal}
        className="shrink-0"
      >
        <ShoppingCart className="h-4 w-4" />
        <span>Buy Now</span>
      </Button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="buy-now-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl border border-border-subtle bg-white shadow-card-hover">
            <div className="flex items-center justify-between rounded-t-2xl border-b border-border-subtle bg-white px-6 py-4">
              <div>
                <h3
                  id="buy-now-modal-title"
                  className="text-lg font-normal text-brand-navy"
                >
                  Select Services — {packageName}
                </h3>
                <p className="mt-0.5 text-xs text-text-muted">
                  Choose the services you want to include in your quote request.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close selector"
                onClick={() => setIsOpen(false)}
                className="cursor-pointer rounded-full p-1 text-text-muted transition-colors hover:bg-surface-slate hover:text-brand-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="space-y-3">
                {options.map((opt) => {
                  const checked = selectedIds.includes(opt.id);
                  return (
                    <label
                      key={opt.id}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 transition-colors ${
                        checked
                          ? "border-brand-accent bg-brand-accent/5"
                          : "border-border-subtle bg-white hover:bg-surface-slate"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleOption(opt.id)}
                          className="sr-only"
                        />
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-brand-accent transition-colors ${
                            checked
                              ? "bg-brand-accent text-white"
                              : "bg-white"
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </span>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-normal text-brand-navy">
                              {opt.title}
                            </span>
                            <span
                              className="group/info relative inline-flex"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                              }}
                            >
                              <button
                                type="button"
                                aria-label={`Main details for ${opt.title}`}
                                className="inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full text-text-subtle transition-colors hover:text-brand-accent focus:outline-none"
                              >
                                <Info className="h-3.5 w-3.5" />
                              </button>
                              <span
                                role="tooltip"
                                className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 hidden w-max max-w-[320px] -translate-x-1/2 space-y-1 rounded-lg border border-border-subtle bg-white p-2.5 text-xs font-normal leading-relaxed text-text-muted shadow-card-hover group-hover/info:block group-focus-within/info:block"
                              >
                                {opt.summary.map((line) => (
                                  <span key={line} className="block whitespace-nowrap">
                                    {line}
                                  </span>
                                ))}
                              </span>
                            </span>
                          </div>
                          <span className="text-xs text-text-muted">
                            {opt.billingBadge}
                          </span>
                        </div>
                      </div>

                      <span className="shrink-0 text-sm font-normal text-brand-navy">
                        {formatInr(opt.price)}
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                <div>
                  <span className="text-xs text-text-muted">Selected Total</span>
                  <p className="font-heading text-lg font-bold text-brand-navy">
                    {formatInr(totalAmount)}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={() => setIsOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    disabled={selectedIds.length === 0}
                    onClick={handleProceed}
                  >
                    Continue to Quote ({selectedIds.length})
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
