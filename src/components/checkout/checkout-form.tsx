"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COUNTRIES, checkoutSchema, type CheckoutValues } from "@/lib/checkout-schema";

interface CheckoutFormProps {
  /** Called only when every field is valid. Throw an Error to show a message to the customer. */
  onSubmit: (values: CheckoutValues) => Promise<void>;
}

const emptyValues: CheckoutValues = {
  email: "",
  fullName: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  region: "",
  postalCode: "",
  country: "US",
};

export function CheckoutForm({ onSubmit }: CheckoutFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onTouched",
    defaultValues: emptyValues,
  });

  async function submit(values: CheckoutValues) {
    setSubmitError(null);
    try {
      await onSubmit(values);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="flex flex-col gap-10"
      aria-describedby={submitError ? "checkout-form-error" : undefined}
    >
      <fieldset className="flex flex-col gap-6">
        <legend className="mb-2 font-serif text-2xl">Contact</legend>
        <Input
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register("email")}
        />
      </fieldset>

      <fieldset className="flex flex-col gap-6">
        <legend className="mb-2 font-serif text-2xl">Shipping address</legend>

        <div className="grid gap-6 md:grid-cols-2">
          <Input
            id="fullName"
            label="Full name"
            autoComplete="name"
            required
            error={errors.fullName?.message}
            {...register("fullName")}
          />
          <Input
            id="phone"
            label="Phone (optional)"
            type="tel"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register("phone")}
          />
        </div>

        <Input
          id="addressLine1"
          label="Address"
          autoComplete="address-line1"
          required
          error={errors.addressLine1?.message}
          {...register("addressLine1")}
        />
        <Input
          id="addressLine2"
          label="Apartment, suite, etc. (optional)"
          autoComplete="address-line2"
          error={errors.addressLine2?.message}
          {...register("addressLine2")}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Input
            id="city"
            label="City"
            autoComplete="address-level2"
            required
            error={errors.city?.message}
            {...register("city")}
          />
          <Input
            id="region"
            label="State / Province / Emirate (optional)"
            autoComplete="address-level1"
            error={errors.region?.message}
            {...register("region")}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Input
            id="postalCode"
            label="Postal code"
            autoComplete="postal-code"
            required
            error={errors.postalCode?.message}
            {...register("postalCode")}
          />

          <div className="flex flex-col gap-2">
            <label
              htmlFor="country"
              className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-ink"
            >
              Country <span aria-hidden="true">*</span>
            </label>
            <select
              id="country"
              autoComplete="country"
              aria-invalid={errors.country ? true : undefined}
              aria-describedby={errors.country ? "country-error" : undefined}
              className="h-12 w-full border-b border-stone bg-transparent font-sans text-base text-ink focus:border-ink focus:outline-none"
              {...register("country")}
            >
              {COUNTRIES.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.name}
                </option>
              ))}
            </select>
            {errors.country && (
              <p id="country-error" role="alert" className="text-sm text-red-700">
                {errors.country.message}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {submitError && (
        <p id="checkout-form-error" role="alert" className="text-sm text-red-700">
          {submitError}
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isSubmitting}
        className="w-full"
      >
        {isSubmitting ? "Placing order…" : "Place Demo Order"}
      </Button>
    </form>
  );
}