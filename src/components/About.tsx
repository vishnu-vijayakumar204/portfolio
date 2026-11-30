import Link from "next/link";
import { Gauge, Smartphone, Network } from "lucide-react";

const CARDS = [
            {
              Icon: Gauge,
              title: "Performance",
              desc: "FCP/LCP optimisation, lazy loading, Core Web Vitals — measurable wins at Myntra scale.",
            },
            {
              Icon: Smartphone,
              title: "Cross-platform",
              desc: "React Native apps shipped to millions; web + mobile parity is a given, not a goal.",
            },
            {
              Icon: Network,
              title: "Scalable systems",
              desc: "Real-time content config across Myntra's entire consumer surface — home, SIS, PLP, PDP.",
            },
          ];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 px-4 py-20 sm:px-6 md:py-28 lg:px-8" style={{ backgroundColor: "var(--background)" }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-xl">
          <h2 className="mb-4 text-3xl font-medium tracking-tight md:text-4xl">
            About me
          </h2>
          <p className="text-lg text-muted-foreground">Technical Lead at Myntra, building products of my own on the side</p>
        </div>

        <div className="mb-10 max-w-3xl rounded-2xl border border-border bg-card p-6 sm:p-8 md:p-10">
          <h3 className="mb-5 text-lg font-medium text-foreground">Story</h3>
          <div className="space-y-4 text-[15px] leading-relaxed text-secondary-foreground">
            <p>
              I&apos;m a <strong className="text-foreground">Technical Lead at Myntra</strong> with
              7+ years of experience building web and mobile products at scale. I own the
              full frontend of home, SIS, PLP, and PDP pages used by millions of shoppers
              across India.
            </p>
            <p>
              Before Myntra, I spent nearly four years at{" "}
              <strong className="text-foreground">Codingmart Technologies</strong> as a Product
              Engineer — architecting backends, setting up CI/CD, and shipping full products
              for early-stage startups.
            </p>
            <p>
              Outside work, I run side projects under{" "}
              <strong className="text-foreground">Deviza Labs</strong> — an AI-powered visa
              planner and an LLM-based expense tracker. I also take on a small number of
              part-time freelance and contract projects alongside my role, for teams who need
              senior engineering capacity for fast, high-performance web &amp; mobile apps.{" "}
              <Link href="/freelance" className="font-medium text-primary hover:underline">How that works</Link>.
            </p>
            <p className="font-mono text-xs text-muted-foreground">React · React Native · Next.js · Node.js · GoLang · MongoDB · SQL</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {CARDS.map((card) => (
            <div key={card.title} className="rounded-2xl border border-border bg-card p-6">
              <card.Icon size={18} strokeWidth={1.5} className="mb-4 text-muted-foreground" aria-hidden="true" />
              <h3 className="mb-2 font-medium text-foreground">{card.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
