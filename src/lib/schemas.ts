import { z } from "zod";

export const proposalFormSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  website: z.string().optional(),
  phone: z.string().optional(),
  message: z.string().optional(),
  companyFax: z.string().max(0).optional(), // honeypot
});

export type ProposalFormValues = z.infer<typeof proposalFormSchema>;

export const quoteFormSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(6, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
  captcha: z.string().refine((val) => val.trim() === "28", {
    message: "Please enter 28 (4 * 7)",
  }),
  companyFax: z.string().max(0).optional(), // honeypot
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export const leadPopupFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(6, "Phone is required"),
  website: z.string().optional(),
  message: z.string().min(5, "Please share a brief message"),
  companyFax: z.string().max(0).optional(), // honeypot
});

export type LeadPopupFormValues = z.infer<typeof leadPopupFormSchema>;

export const apiLeadSchema = z.object({
  formType: z.enum(["proposal", "quote", "popup"]),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  website: z.string().optional(),
  service: z.string().optional(),
  message: z.string().optional(),
  companyFax: z.string().optional(),
});
