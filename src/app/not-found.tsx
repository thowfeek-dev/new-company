"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/i18n/locale-provider";

export default function NotFound() {
  const { t } = useI18n();

  return (
    <section className="mesh-hero flex min-h-[70svh] items-center pb-20 pt-28">
      <div className="container-site max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight">{t.notFound.title}</h1>
        <p className="mt-4 text-muted">{t.notFound.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/">{t.notFound.home}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">{t.notFound.consult}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
