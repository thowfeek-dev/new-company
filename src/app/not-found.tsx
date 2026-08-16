import Link from "next/link";
import { Button } from "@/components/ui/button";
import { consultationHref } from "@/config/site";

export default function NotFound() {
  const consultHref = consultationHref();

  return (
    <section className="mesh-hero flex min-h-[70svh] items-center pb-20 pt-28">
      <div className="container-site max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight">Page not found</h1>
        <p className="mt-4 text-muted">That page does not exist. Return home{consultHref ? " or start a consultation" : ""}.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/">Home</Link>
          </Button>
          {consultHref ? (
            <Button asChild variant="outline">
              {consultHref.startsWith("/") ? (
                <Link href={consultHref}>Get Consultation</Link>
              ) : (
                <a href={consultHref}>Get Consultation</a>
              )}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
