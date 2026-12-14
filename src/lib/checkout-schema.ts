import { z } from "zod";

export const COUNTRIES = [
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "CA", name: "Canada" },
  { code: "AE", name: "United Arab Emirates" },
] as const;

const countryCodes = COUNTRIES.map((c) => c.code) as [string, ...string[]];

export const checkoutSchema = z.object({
  email: z.email("Please enter a valid email address"),
  fullName: z.string().trim().min(2, "Please enter your full name"),
  phone: z.string().trim().max(20, "Phone number is too long").optional(),
  addressLine1: z.string().trim().min(5, "Please enter your address"),
  addressLine2: z.string().trim().optional(),
  city: z.string().trim().min(2, "Please enter your city"),
  region: z.string().trim().optional(),
  postalCode: z.string().trim().min(3, "Please enter a postal code"),
  country: z.enum(countryCodes, { message: "Please select a country" }),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;