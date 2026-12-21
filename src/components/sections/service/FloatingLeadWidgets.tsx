"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, MessageCircle, Send, X } from "lucide-react";
import { leadPopupFormSchema, type LeadPopupFormValues } from "@/lib/schemas";
import { siteConfig } from "@/data/siteConfig";

export function FloatingLeadWidgets() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<LeadPopupFormValues>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      website: "",
      message: "",
      companyFax: "",
    },
  });

  const phoneDigits = siteConfig.contact.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${phoneDigits}`;

  const onSubmit = async (values: LeadPopupFormValues) => {
    setServerError(null);
    const parsed = leadPopupFormSchema.safeParse(values);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof LeadPopupFormValues;
        form.setError(field, { message: issue.message });
      }
      return;
    }

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "popup", ...parsed.data }),
      });

      if (!response.ok) {
        setServerError("Submission failed. Please try again.");
        return;
      }

      setSubmitted(true);
      form.reset();
    } catch {
      setServerError("Network error. Please try again.");
    }
  };

  return (
    <>
      {/* Bottom-left Fixed WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 left-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-brand-success text-white shadow-card-hover transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6 fill-current" />
      </a>

      {/* Bottom-right Floating Lead Trigger */}
      <button
        type="button"
        onClick={() => {
          setSubmitted(false);
          setIsOpen(true);
        }}
        className="fixed bottom-5 right-5 z-40 cursor-pointer rounded-full bg-brand-accent px-5 py-3 font-heading text-xs font-bold text-white shadow-cta transition-transform hover:scale-105 hover:bg-brand-accent-hover sm:text-sm"
      >
        Want More Leads or Sales?
      </button>

      {/* Slide-in / Modal Lead Popup (Form C) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-popup-title"
        >
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-card-hover">
            <div className="flex items-center justify-between bg-brand-accent px-6 py-4 text-white">
              <h2 id="lead-popup-title" className="font-heading text-lg font-bold text-white">
                Want More Leads or Sales?
              </h2>
              <button
                type="button"
                aria-label="Close popup"
                onClick={() => setIsOpen(false)}
                className="cursor-pointer rounded-full p-1 text-white/90 transition-colors hover:bg-white/20 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="flex items-start gap-3 rounded-xl border border-brand-success/30 bg-green-50 p-4 text-sm font-semibold text-brand-success">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>
                    Thank you! We received your inquiry and will reach out shortly.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-3.5"
                  noValidate
                >
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                    {...form.register("companyFax")}
                  />

                  <div>
                    <input
                      type="text"
                      placeholder="Name"
                      aria-label="Name"
                      {...form.register("name")}
                      className="h-10 w-full rounded-lg border border-border-subtle px-3 text-sm text-brand-navy focus:border-brand-accent focus:outline-none"
                    />
                    {form.formState.errors.name && (
                      <p className="mt-1 text-xs text-red-600">
                        {form.formState.errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      aria-label="Email"
                      {...form.register("email")}
                      className="h-10 w-full rounded-lg border border-border-subtle px-3 text-sm text-brand-navy focus:border-brand-accent focus:outline-none"
                    />
                    {form.formState.errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        {form.formState.errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="tel"
                      placeholder="Phone *"
                      aria-label="Phone"
                      {...form.register("phone")}
                      className="h-10 w-full rounded-lg border border-border-subtle px-3 text-sm text-brand-navy focus:border-brand-accent focus:outline-none"
                    />
                    {form.formState.errors.phone && (
                      <p className="mt-1 text-xs text-red-600">
                        {form.formState.errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="url"
                      placeholder="Website / URL"
                      aria-label="Website / URL"
                      {...form.register("website")}
                      className="h-10 w-full rounded-lg border border-border-subtle px-3 text-sm text-brand-navy focus:border-brand-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <textarea
                      rows={3}
                      placeholder="Message *"
                      aria-label="Message"
                      {...form.register("message")}
                      className="w-full rounded-lg border border-border-subtle p-3 text-sm text-brand-navy focus:border-brand-accent focus:outline-none"
                    />
                    {form.formState.errors.message && (
                      <p className="mt-1 text-xs text-red-600">
                        {form.formState.errors.message.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <p className="text-xs font-medium text-red-600">{serverError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-accent font-heading text-sm font-bold text-white shadow-cta transition-colors hover:bg-brand-accent-hover disabled:opacity-60"
                  >
                    <span>
                      {form.formState.isSubmitting ? "Submitting..." : "Submit"}
                    </span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
