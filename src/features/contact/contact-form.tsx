"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/i18n/locale-provider";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type FormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const fieldClass =
  "w-full rounded-md border border-border bg-background px-3.5 py-2.5 font-sans text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30";

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const { t, locale } = useI18n();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [delivered, setDelivered] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
   
  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, t.form.errors.name),
        company: z.string().min(1, t.form.errors.company),
        email: z.string().email(t.form.errors.email),
        phone: z.string().min(6, t.form.errors.phone),
        service: z.string().min(1, t.form.errors.service),
        message: z.string().min(10, t.form.errors.message),
      }),
    [t],
  );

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
      setErrorMessage(t.form.sendError);
    }
  };

  if (status === "success") {
    return (
      <div
        className="rounded-2xl border border-border bg-background-elevated p-8"
        role="status"
        lang={locale === "ar" ? "ar" : "en"}
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        <h3 className="font-display text-2xl font-semibold">{t.form.thanks}</h3>
        {delivered ? (
          <p className="mt-2 text-muted">{t.form.delivered}</p>
        ) : (
          <p className="mt-2 text-muted">{t.form.notDelivered}</p>
        )}
        <Button className="mt-6" variant="outline" onClick={() => setStatus("idle")}>
          {t.form.another}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border border-border bg-background-elevated p-6 md:p-8"
      noValidate
      lang={locale === "ar" ? "ar" : "en"}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      {status === "error" ? (
        <p className="rounded-md border border-danger/30 bg-danger/5 px-3 py-2 text-sm text-danger" role="alert">
          {errorMessage || t.form.sendError}
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            {t.form.name} <span className="text-danger">*</span>
          </label>
          <input id="name" className={cn(fieldClass, errors.name && "border-danger")} autoComplete="name" {...register("name")} />
          {errors.name ? <p className="mt-1 text-xs text-danger">{t.form.errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium">
            {t.form.company} <span className="text-danger">*</span>
          </label>
          <input id="company" className={cn(fieldClass, errors.company && "border-danger")} autoComplete="organization" {...register("company")} />
          {errors.company ? <p className="mt-1 text-xs text-danger">{t.form.errors.company}</p> : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            {t.form.email} <span className="text-danger">*</span>
          </label>
          <input id="email" type="email" dir="ltr" className={cn(fieldClass, errors.email && "border-danger")} autoComplete="email" {...register("email")} />
          {errors.email ? <p className="mt-1 text-xs text-danger">{t.form.errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
            {t.form.phone} <span className="text-danger">*</span>
          </label>
          <input id="phone" dir="ltr" className={cn(fieldClass, errors.phone && "border-danger")} autoComplete="tel" {...register("phone")} />
          {errors.phone ? <p className="mt-1 text-xs text-danger">{t.form.errors.phone}</p> : null}
        </div>
      </div>

      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-medium">
          {t.form.service} <span className="text-danger">*</span>
        </label>
        <select id="service" className={cn(fieldClass, errors.service && "border-danger")} {...register("service")}>
          <option value="">{t.form.selectService}</option>
          {t.form.enquiry.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.service ? <p className="mt-1 text-xs text-danger">{t.form.errors.service}</p> : null}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          {t.form.message} <span className="text-danger">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          className={cn(fieldClass, "resize-y", errors.message && "border-danger")}
          {...register("message")}
        />
        {errors.message ? <p className="mt-1 text-xs text-danger">{t.form.errors.message}</p> : null}
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? t.form.sending : t.form.send}
      </Button>
    </form>
  );
}
