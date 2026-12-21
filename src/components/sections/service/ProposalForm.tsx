"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2 } from "lucide-react";
import { proposalFormSchema, type ProposalFormValues } from "@/lib/schemas";

export interface ProposalFormProps {
  title: string;
}

export function ProposalForm({ title }: ProposalFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<ProposalFormValues>({
    defaultValues: {
      name: "",
      email: "",
      website: "",
      phone: "",
      message: "",
      companyFax: "",
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pkg = params.get("package");
    if (pkg && !form.getValues("message")) {
      form.setValue("message", `Interested in package: ${pkg}`);
    }
  }, [form]);

  const onSubmit = async (values: ProposalFormValues) => {
    setServerError(null);
    const parsed = proposalFormSchema.safeParse(values);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof ProposalFormValues;
        form.setError(field, { message: issue.message });
      }
      return;
    }

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "proposal", ...parsed.data }),
      });

      if (!response.ok) {
        setServerError("Something went wrong. Please try again.");
        return;
      }

      setSubmitted(true);
      form.reset();
    } catch {
      setServerError("Network error. Please try again.");
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border border-border-subtle bg-white shadow-card-hover">
      {/* Coral-Orange Curved Header */}
      <div className="relative bg-brand-accent px-6 py-4 text-center text-white">
        <h2 className="font-heading text-lg font-bold text-white sm:text-xl">
          {title}
        </h2>
      </div>

      <div className="p-6">
        {submitted ? (
          <div className="flex items-start gap-3 rounded-lg border border-brand-success/30 bg-green-50 p-4 text-sm font-semibold text-brand-success">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            <span>
              Thank you! Your proposal request has been received. Our eCommerce SEO team will contact you shortly.
            </span>
          </div>
        ) : (
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-3.5"
            noValidate
          >
            {/* Honeypot */}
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
                className="h-10 w-full rounded border border-border-subtle px-3 text-sm text-brand-navy placeholder:text-text-subtle focus:border-brand-accent focus:outline-none"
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
                placeholder="E-mail"
                aria-label="E-mail"
                {...form.register("email")}
                className="h-10 w-full rounded border border-border-subtle px-3 text-sm text-brand-navy placeholder:text-text-subtle focus:border-brand-accent focus:outline-none"
              />
              {form.formState.errors.email && (
                <p className="mt-1 text-xs text-red-600">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>

            <div>
              <input
                type="url"
                placeholder="Website / URL"
                aria-label="Website / URL"
                {...form.register("website")}
                className="h-10 w-full rounded border border-border-subtle px-3 text-sm text-brand-navy placeholder:text-text-subtle focus:border-brand-accent focus:outline-none"
              />
            </div>

            <div>
              <input
                type="tel"
                placeholder="Phone"
                aria-label="Phone"
                {...form.register("phone")}
                className="h-10 w-full rounded border border-border-subtle px-3 text-sm text-brand-navy placeholder:text-text-subtle focus:border-brand-accent focus:outline-none"
              />
            </div>

            <div>
              <textarea
                rows={3}
                placeholder="Your Message"
                aria-label="Your Message"
                {...form.register("message")}
                className="w-full rounded border border-border-subtle p-3 text-sm text-brand-navy placeholder:text-text-subtle focus:border-brand-accent focus:outline-none"
              />
            </div>

            {serverError && (
              <p className="text-xs font-medium text-red-600">{serverError}</p>
            )}

            <div className="pt-1 text-center">
              <button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="inline-flex min-w-32 cursor-pointer items-center justify-center rounded bg-brand-accent px-6 py-2.5 font-heading text-sm font-bold text-white shadow-cta transition-colors hover:bg-brand-accent-hover disabled:opacity-60"
              >
                {form.formState.isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
