"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { enquiryOptions } from "@/data/content";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  company: z.string().min(1, "Please enter your company name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(6, "Enter a phone number we can reach"),
  service: z.string().min(1, "Select a service"),
  message: z.string().min(10, "Tell us a little about what you need"),
});

type FormValues = z.infer<typeof schema>;

const fieldClass =
  "w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30";

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [delivered, setDelivered] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      service: defaultService ?? "",
      message: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setStatus("idle");
    setErrorMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as { ok?: boolean; delivered?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Unable to send");
      }
      trackEvent("contact_form_submit", { service: values.service });
      setDelivered(Boolean(data.delivered));
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setErrorMessage("We could not send your message. Please try again, or use phone, WhatsApp, or email.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-border bg-background-elevated p-8" role="status">
        <h3 className="font-display text-2xl font-semibold">Thank you</h3>
        {delivered ? (
          <p className="mt-2 text-muted">Your enquiry has been received. We will follow up using the details you provided.</p>
        ) : (
          <p className="mt-2 text-muted">
            Thank you. A delivery endpoint is not connected yet — please also reach us by phone, WhatsApp, or email so we
            can respond without delay.
          </p>
        )}
        <Button className="mt-6" variant="outline" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-border bg-background-elevated p-6 md:p-8" noValidate>
      {status === "error" ? (
        <p className="rounded-md border border-danger/30 bg-danger/5 px-3 py-2 text-sm text-danger" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Name <span className="text-danger">*</span>
          </label>
          <input id="name" className={cn(fieldClass, errors.name && "border-danger")} autoComplete="name" {...register("name")} />
          {errors.name ? <p className="mt-1 text-xs text-danger">{errors.name.message}</p> : null}
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium">
            Company <span className="text-danger">*</span>
          </label>
          <input id="company" className={cn(fieldClass, errors.company && "border-danger")} autoComplete="organization" {...register("company")} />
          {errors.company ? <p className="mt-1 text-xs text-danger">{errors.company.message}</p> : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email <span className="text-danger">*</span>
          </label>
          <input id="email" type="email" className={cn(fieldClass, errors.email && "border-danger")} autoComplete="email" {...register("email")} />
          {errors.email ? <p className="mt-1 text-xs text-danger">{errors.email.message}</p> : null}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
            Phone <span className="text-danger">*</span>
          </label>
          <input id="phone" className={cn(fieldClass, errors.phone && "border-danger")} autoComplete="tel" {...register("phone")} />
          {errors.phone ? <p className="mt-1 text-xs text-danger">{errors.phone.message}</p> : null}
        </div>
      </div>

      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-medium">
          Service interested in <span className="text-danger">*</span>
        </label>
        <select id="service" className={cn(fieldClass, errors.service && "border-danger")} {...register("service")}>
          <option value="">Select a service</option>
          {enquiryOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.service ? <p className="mt-1 text-xs text-danger">{errors.service.message}</p> : null}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message <span className="text-danger">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          className={cn(fieldClass, "resize-y", errors.message && "border-danger")}
          {...register("message")}
        />
        {errors.message ? <p className="mt-1 text-xs text-danger">{errors.message.message}</p> : null}
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
