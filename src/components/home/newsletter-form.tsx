"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";

const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address")
    .email("Enter a valid email address"),
  consent: z.boolean().refine((value) => value === true, {
    message: "Please tick the box to subscribe",
  }),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

interface NewsletterFormProps {
  /**
   * Called with a valid email address. Stage 7 connects this to a server action.
   * If omitted, the form runs a short simulated delay so the demo still behaves realistically.
   */
  onSubscribe?: (email: string) => Promise<void>;
}

export function NewsletterForm({ onSubscribe }: NewsletterFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    mode: "onTouched",
    defaultValues: { email: "", consent: false },
  });

  async function submit(values: NewsletterValues) {
    setServerError(null);
    try {
      if (onSubscribe) {
        await onSubscribe(values.email);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
      setIsSubscribed(true);
      reset();
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "We could not subscribe you. Please try again.",
      );
    }
  }

  return (
    <section aria-labelledby="newsletter-heading" className="bg-ink py-24 text-ivory">
      <Container className="grid gap-10 md:grid-cols-2 md:items-start md:gap-20">
        <div className="flex flex-col gap-4">
          <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-ivory/60">
            Newsletter
          </p>
          <h2 id="newsletter-heading" className="font-serif text-4xl leading-tight md:text-5xl">
            Join the House
          </h2>
          <p className="max-w-md text-base leading-relaxed text-ivory/70">
            New arrivals, private previews and the stories behind each collection, sent
            occasionally.
          </p>
        </div>

        {isSubscribed ? (
          <p role="status" className="font-serif text-2xl">
            Thank you. You are now on the list.
          </p>
        ) : (
          <form noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-8">
            <div className="[&_input]:border-ivory/40 [&_input]:text-ivory [&_label]:text-ivory [&_input]:focus:border-ivory [&_p]:text-red-300">
              <Input
                id="newsletter-email"
                label="Email address"
                type="email"
                autoComplete="email"
                required
                error={errors.email?.message}
                {...register("email")}
              />
            </div>

            <label className="flex items-start gap-3 text-xs leading-relaxed text-ivory/70">
              <input
                type="checkbox"
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={errors.consent ? "newsletter-consent-error" : undefined}
                className="mt-0.5 h-4 w-4 shrink-0 accent-ivory"
                {...register("consent")}
              />
              <span>
                I would like to receive emails from ÉLAN MODE. I can unsubscribe at any time. Read
                our{" "}
                <Link href="/privacy" className="underline underline-offset-4 hover:text-ivory">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.consent && (
              <p id="newsletter-consent-error" role="alert" className="-mt-6 text-sm text-red-300">
                {errors.consent.message}
              </p>
            )}

            {serverError && (
              <p role="alert" className="text-sm text-red-300">
                {serverError}
              </p>
            )}

            <Button
              type="submit"
              variant="secondary"
              size="lg"
              disabled={isSubmitting}
              className="w-full border-ivory text-ivory hover:bg-ivory hover:text-ink"
            >
              {isSubmitting ? "Subscribing…" : "Subscribe"}
            </Button>
          </form>
        )}
      </Container>
    </section>
  );
}