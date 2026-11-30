import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui";

/**
 * Server component: no client JS, no canvas, no animation loop. The LCP element is the
 * H1 and it paints with the HTML.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-0px)] items-center px-4 pb-16 pt-28 sm:px-6 md:pt-32 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <p className="mb-8 flex items-center gap-2 font-mono text-sm text-muted-foreground">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary" />
            Open to a few part-time engagements
          </p>

          <h1 className="mb-4 text-5xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Vishnu Vijayakumar
          </h1>

          <p className="mb-6 text-balance text-xl text-secondary-foreground sm:text-2xl">
            Technical Lead at Myntra · React, Next.js &amp; React Native
          </p>

          <p className="mb-4 max-w-xl text-base leading-relaxed text-secondary-foreground sm:text-lg">
            I build high-scale web &amp; mobile products as a Technical Lead at Myntra. Alongside that, I
            help startups ship production-ready products and features on a part-time basis.
          </p>

          <p className="mb-9 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Need senior engineering capacity without hiring another full-time engineer? I take on
            React / Next.js and React Native builds, SaaS and AI-powered product features, Next.js
            migrations, performance work and frontend architecture.
          </p>

          <div className="mb-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="#contact">
              Start a project <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#projects" variant="secondary">View my work</ButtonLink>
          </div>

          <p className="text-sm text-muted-foreground">
            Remote, worldwide ·{" "}
            <Link href="/freelance" className="text-foreground hover:text-primary">
              How part-time engagements work
            </Link>
          </p>
        </div>

        {/* Product preview: one fact already stated in Experience, drawn as a readout. */}
        <figure
          className="rounded-2xl border border-border bg-card p-6 sm:p-8"
          aria-label="Algorithmic Store at Myntra: page deployment cycle reduced from 1 month to 2 days"
        >
          <figcaption className="mb-8 flex items-baseline justify-between gap-4 font-mono text-xs text-muted-foreground">
            <span>Algorithmic Store · Myntra</span>
            <span>Page deployment cycle</span>
          </figcaption>

          <div aria-hidden="true" className="space-y-6">
            <div>
              <div className="mb-2 flex items-baseline justify-between font-mono text-xs text-muted-foreground">
                <span>Before</span>
                <span>1 month</span>
              </div>
              <div className="h-3 w-full rounded-sm bg-muted-foreground/30" />
            </div>
            <div>
              <div className="mb-2 flex items-baseline justify-between font-mono text-xs text-foreground">
                <span>After</span>
                <span>2 days</span>
              </div>
              <div className="h-3 rounded-sm bg-primary" style={{ width: "6.7%", minWidth: 8 }} />
            </div>
          </div>

          <p className="mt-10 text-4xl font-medium sm:text-5xl tracking-[-0.03em] tabular-nums" aria-hidden="true">
            1 month <span className="text-muted-foreground">→</span> 2 days
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Built the Algorithmic Store, driving a measurable CTR lift.
          </p>
        </figure>
      </div>
    </section>
  );
}
