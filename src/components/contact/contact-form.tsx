"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CONTACT_TOPICS, contactSchema, type ContactValues } from "@/lib/contact-schema";

interface ContactFormProps {
  /** Optional custom submit handler. If omitted, the form sends to the Formspree endpoint. */
  onSubmit?: (values: ContactValues) => Promise<void>;
}

const FALLBACK_ERROR = "We could not send your message. Please try again.";

export function ContactForm({ onSubmit }: ContactFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSent, setIsSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", topic: "order", message: "" },
  });

  async function sendToEndpoint(values: ContactValues) {
    const endpoint = (process.env as { NEXT_PUBLIC_CONTACT_ENDPOINT?: string })
      .NEXT_PUBLIC_CONTACT_ENDPOINT;
    if (!endpoint) {
      throw new Error("The contact form is not configured yet. Please email us directly.");
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        topic: values.topic,
        message: values.message,
      }),
    });

    if (!response.ok) {
      throw new Error(FALLBACK_ERROR);
    }
  }

  async function submit(values: ContactValues) {
    setSubmitError(null);
    try {
      if (onSubmit) {
        await onSubmit(values);
      } else {
        await sendToEndpoint(values);
      }
      setIsSent(true);
      reset();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : FALLBACK_ERROR);
    }
  }

  if (isSent) {
    return (
      <div role="status" className="flex flex-col gap-4 border border-stone bg-beige p-8">
        <h2 className="font-serif text-3xl">Thank you</h2>
        <p className="text-sm leading-relaxed text-muted">
          Your message has been received. A member of the client care team will reply within two
          business days.
        </p>
        <Button variant="ghost" className="self-start" onClick={() => setIsSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-8">
      <div className="grid gap-6 md:grid-cols-2">
        <Input
          id="contact-name"
          label="Name"
          autoComplete="name"
          required
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          id="contact-email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register("email")}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-topic"
          className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-ink"
        >
          Topic <span aria-hidden="true">*</span>
        </label>
        <select
          id="contact-topic"
          aria-invalid={errors.topic ? true : undefined}
          aria-describedby={errors.topic ? "contact-topic-error" : undefined}
          className="h-12 w-full border-b border-stone bg-transparent font-sans text-base text-ink focus:border-ink focus:outline-none"
          {...register("topic")}
        >
          {CONTACT_TOPICS.map((topic) => (
            <option key={topic.value} value={topic.value}>
              {topic.label}
            </option>
          ))}
        </select>
        {errors.topic && (
          <p id="contact-topic-error" role="alert" className="text-sm text-red-700">
            {errors.topic.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-ink"
        >
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={6}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="w-full resize-y border-b border-stone bg-transparent py-3 font-sans text-base text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"
          {...register("message")}
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="text-sm text-red-700">
            {errors.message.message}
          </p>
        )}
      </div>

      {submitError && (
        <p role="alert" className="text-sm text-red-700">
          {submitError}
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isSubmitting}
        className="self-start"
      >
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}