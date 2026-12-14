import { z } from "zod";

export const CONTACT_TOPICS = [
  { value: "order", label: "An existing order" },
  { value: "product", label: "A product or fit question" },
  { value: "returns", label: "Shipping or returns" },
  { value: "press", label: "Press and collaborations" },
  { value: "other", label: "Something else" },
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name")
    .max(100, "Name must be 100 characters or fewer"),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address")
    .email("Enter a valid email address"),
  topic: z.enum(["order", "product", "returns", "press", "other"], {
    message: "Select a topic",
  }),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so we can help")
    .max(2000, "Message must be 2000 characters or fewer"),
});

export type ContactValues = z.infer<typeof contactSchema>;