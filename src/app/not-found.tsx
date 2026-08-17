import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mesh-hero flex min-h-[70svh] items-center pb-20 pt-28">
      <div className="container-site max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight">Page not found</h1>
        <p className="mt-4 text-muted">That page does not exist. Return home or start a consultation.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/">Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">Get Consultation</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
