"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Award, CheckCircle2, Send } from "lucide-react";
import { Button, Container } from "@/components/ui";
import { quoteFormData } from "@/data/homepage";

const quoteSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(6, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
  captcha: z.string().refine((val) => val.trim() === "28", {
    message: "Please enter 28 (4 * 7)",
  }),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

const quickLeadSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(6, "Phone is required"),
  url: z.string().min(3, "Website URL is required"),
  message: z.string().optional(),
});

type QuickLeadValues = z.infer<typeof quickLeadSchema>;

export function QuoteAndLeadFormsSection() {
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quickSubmitted, setQuickSubmitted] = useState(false);
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [quickSubmitting, setQuickSubmitting] = useState(false);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [quickError, setQuickError] = useState<string | null>(null);

  const quoteForm = useForm<QuoteFormValues>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: quoteFormData.serviceOptions[0],
      message: "",
      captcha: "",
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pkg = params.get("package");
    const selected = params.get("selected");
    const total = params.get("total");
    if (pkg || selected) {
      const lines: string[] = [];
      if (pkg) lines.push(`Package: ${pkg}`);
      const serviceItems = (selected ?? "")
        .split(/\n|\s*,\s*(?=[A-Za-z])/)
        .map((item) => item.trim())
        .filter(Boolean);
      if (serviceItems.length > 0) {
        lines.push("Selected Services:");
        for (const item of serviceItems) {
          lines.push(`- ${item}`);
        }
      }
      if (total) lines.push(`Estimated Total: ${total}`);
      quoteForm.setValue("message", lines.join("\n"));

      const lower = (selected ?? "").toLowerCase();
      if (
        serviceItems.length === 1 &&
        (lower === "seo" || lower.startsWith("seo –"))
      ) {
        quoteForm.setValue("service", "SEO");
      } else if (
        serviceItems.length === 1 &&
        lower.includes("social media")
      ) {
        quoteForm.setValue("service", "Social Media");
      } else {
        quoteForm.setValue("service", "Other");
      }
    }
  }, [quoteForm]);

  const quickForm = useForm<QuickLeadValues>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      url: "",
      message: "",
    },
  });

  const onQuoteSubmit = async (values: QuoteFormValues) => {
    setQuoteError(null);
    const parsed = quoteSchema.safeParse(values);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof QuoteFormValues;
        quoteForm.setError(field, { message: issue.message });
      }
      return;
    }

    setQuoteSubmitting(true);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "quote",
          name: parsed.data.name,
          email: parsed.data.email,
          phone: parsed.data.phone,
          service: parsed.data.service,
          message: parsed.data.message,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setQuoteError(data.error || "Failed to send request. Please try again.");
        return;
      }
      setQuoteSubmitted(true);
      quoteForm.reset();
    } catch {
      setQuoteError("Network error. Please try again.");
    } finally {
      setQuoteSubmitting(false);
    }
  };

  const onQuickSubmit = async (values: QuickLeadValues) => {
    setQuickError(null);
    const parsed = quickLeadSchema.safeParse(values);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof QuickLeadValues;
        quickForm.setError(field, { message: issue.message });
      }
      return;
    }

    setQuickSubmitting(true);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "popup",
          name: parsed.data.name,
          email: parsed.data.email,
          phone: parsed.data.phone,
          website: parsed.data.url,
          message: parsed.data.message,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setQuickError(data.error || "Failed to send request. Please try again.");
        return;
      }
      setQuickSubmitted(true);
      quickForm.reset();
    } catch {
      setQuickError("Network error. Please try again.");
    } finally {
      setQuickSubmitting(false);
    }
  };

  return (
    <>
      {/* Main Request A Quote Section */}
      <section
        id="request-quote"
        className="border-t border-border-subtle bg-surface-slate py-16 lg:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Award Pitch */}
            <div className="space-y-5 lg:col-span-5">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-accent text-white shadow-cta">
                <Award className="h-6 w-6" />
              </div>
              <h2 className="font-heading text-3xl font-extrabold text-brand-navy sm:text-4xl">
                {quoteFormData.leftHeading}
              </h2>
              <p className="text-base leading-relaxed text-text-muted">
                {quoteFormData.leftSubtitle}
              </p>
            </div>

            {/* Right Quote Form */}
            <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-card sm:p-8 lg:col-span-7">
              <h2 className="font-heading text-2xl font-bold text-brand-navy">
                {quoteFormData.formHeading}
              </h2>

              {quoteSubmitted ? (
                <div className="mt-6 flex items-center gap-3 rounded-xl border border-brand-success/30 bg-green-50 p-4 text-sm font-semibold text-brand-success">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>
                    Thank you! Our team has received your quote request and will respond shortly.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={quoteForm.handleSubmit(onQuoteSubmit)}
                  className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
                  noValidate
                >
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-brand-navy">
                      Name *
                    </label>
                    <input
                      type="text"
                      {...quoteForm.register("name")}
                      placeholder="Your full name"
                      className="h-11 w-full rounded-lg border border-border-subtle px-3.5 text-sm text-brand-navy focus:border-brand-accent focus:outline-none"
                    />
                    {quoteForm.formState.errors.name && (
                      <p className="mt-1 text-xs text-red-600">
                        {quoteForm.formState.errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-brand-navy">
                      Email *
                    </label>
                    <input
                      type="email"
                      {...quoteForm.register("email")}
                      placeholder="you@company.com"
                      className="h-11 w-full rounded-lg border border-border-subtle px-3.5 text-sm text-brand-navy focus:border-brand-accent focus:outline-none"
                    />
                    {quoteForm.formState.errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        {quoteForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-brand-navy">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      {...quoteForm.register("phone")}
                      placeholder="+91 99535 32683"
                      className="h-11 w-full rounded-lg border border-border-subtle px-3.5 text-sm text-brand-navy focus:border-brand-accent focus:outline-none"
                    />
                    {quoteForm.formState.errors.phone && (
                      <p className="mt-1 text-xs text-red-600">
                        {quoteForm.formState.errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-brand-navy">
                      Service Required *
                    </label>
                    <select
                      {...quoteForm.register("service")}
                      className="h-11 w-full rounded-lg border border-border-subtle bg-white px-3.5 text-sm text-brand-navy focus:border-brand-accent focus:outline-none"
                    >
                      {quoteFormData.serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-brand-navy">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      {...quoteForm.register("message")}
                      placeholder="Tell us about your website and goals..."
                      className="w-full rounded-lg border border-border-subtle p-3.5 text-sm text-brand-navy focus:border-brand-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-brand-navy">
                      Captcha * (4 * 7 =)
                    </label>
                    <input
                      type="text"
                      {...quoteForm.register("captcha")}
                      placeholder="Enter answer"
                      className="h-11 w-full rounded-lg border border-border-subtle px-3.5 text-sm text-brand-navy focus:border-brand-accent focus:outline-none"
                    />
                    {quoteForm.formState.errors.captcha && (
                      <p className="mt-1 text-xs text-red-600">
                        {quoteForm.formState.errors.captcha.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col justify-end gap-2">
                    {quoteError && (
                      <p className="text-xs font-medium text-red-600">
                        {quoteError}
                      </p>
                    )}
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      disabled={quoteSubmitting}
                    >
                      {quoteSubmitting ? "Sending..." : quoteFormData.submitLabel}
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Bottom Quick Lead Banner */}
      <section className="bg-brand-accent py-12 text-white">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
              {quoteFormData.bottomBannerHeading}
            </h2>

            {quickSubmitted ? (
              <p className="rounded-lg bg-white/15 px-4 py-2.5 text-sm font-semibold text-white">
                Request received! Our SEO strategist will contact you soon.
              </p>
            ) : (
              <form
                onSubmit={quickForm.handleSubmit(onQuickSubmit)}
                className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:max-w-3xl lg:grid-cols-5"
                noValidate
              >
                <input
                  type="text"
                  {...quickForm.register("name")}
                  placeholder="Name *"
                  className="h-11 rounded-lg bg-white px-3 text-sm text-brand-navy placeholder:text-text-subtle focus:outline-none"
                />
                <input
                  type="email"
                  {...quickForm.register("email")}
                  placeholder="Email *"
                  className="h-11 rounded-lg bg-white px-3 text-sm text-brand-navy placeholder:text-text-subtle focus:outline-none"
                />
                <input
                  type="tel"
                  {...quickForm.register("phone")}
                  placeholder="Phone *"
                  className="h-11 rounded-lg bg-white px-3 text-sm text-brand-navy placeholder:text-text-subtle focus:outline-none"
                />
                <input
                  type="text"
                  {...quickForm.register("url")}
                  placeholder="Website / URL *"
                  className="h-11 rounded-lg bg-white px-3 text-sm text-brand-navy placeholder:text-text-subtle focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={quickSubmitting}
                  className="h-11 cursor-pointer rounded-lg bg-brand-navy px-5 font-heading text-sm font-bold text-white transition-colors hover:bg-slate-900 disabled:opacity-60"
                >
                  {quickSubmitting ? "Sending..." : quoteFormData.bottomSubmitLabel}
                </button>
              </form>
            )}
          </div>
          {quickError && (
            <p className="mt-3 text-right text-xs font-medium text-white">
              {quickError}
            </p>
          )}
        </Container>
      </section>
    </>
  );
}
