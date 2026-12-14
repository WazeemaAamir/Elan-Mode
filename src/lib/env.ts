import { z } from "zod";

/**
 * Public variables are safe to expose to the browser.
 * Only NEXT_PUBLIC_ variables may be read here, because Next.js
 * inlines them into the client bundle.
 */
const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
});

export const publicEnv = publicSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

/**
 * Server-only variables. Call this function from server code only
 * (Server Components, Route Handlers, Server Actions).
 * It is a function, not a constant, so the value is read only when needed.
 */
export function getServerEnv() {
  const serverSchema = z.object({
    DATABASE_URL: z.string().min(1, "DATABASE_URL is missing. Add it to .env.local."),
  });

  return serverSchema.parse({
    DATABASE_URL: process.env.DATABASE_URL,
  });
}