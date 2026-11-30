import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { OWN_PRODUCTS, CLIENT_WORK, caseStudyPath } from "@/data/caseStudies";

const LABEL = "mb-1 text-xs font-medium text-muted-foreground";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-20 px-4 py-20 sm:px-6 md:py-28 lg:px-8"
      style={{ backgroundColor: "var(--background)" }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <h2 className="mb-4 text-3xl font-medium tracking-tight md:text-4xl">
            Featured projects
          </h2>
          <p className="text-lg text-muted-foreground">
            I don&apos;t just code tickets. I can take a product from idea to production. These three I
            built myself, under Deviza Labs.
          </p>
        </div>

        {/* Own products */}
        <div className="grid gap-6 lg:grid-cols-3">
          {OWN_PRODUCTS.map((p) => (
            <article
              key={p.slug}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/25"
            >
              <div className="mb-4 flex items-start justify-start gap-3">
                                <div className="flex flex-wrap justify-start gap-3">
                  {p.wip && (
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                      WIP
                    </span>
                  )}
                  <span className="font-mono text-xs text-muted-foreground">
                    Own product
                  </span>
                </div>
              </div>

              <h3 className="mb-1 text-xl font-medium text-foreground">{p.title}</h3>
              <p className="mb-4 font-mono text-xs text-muted-foreground">{p.category}</p>

              <div className="mb-4 flex-1 space-y-3 text-sm leading-relaxed">
                <div>
                  <p className={LABEL}>What it does</p>
                  <p className="text-muted-foreground">{p.whatItIs}</p>
                </div>
                {p.cardBuilt && (
                  <div>
                    <p className={LABEL}>What I built</p>
                    <p className="text-muted-foreground">{p.cardBuilt}</p>
                  </div>
                )}
                {p.cardDecision && (
                  <div>
                    <p className={LABEL}>Key decision</p>
                    <p className="text-muted-foreground">{p.cardDecision}</p>
                  </div>
                )}
                {p.cardOutcome && (
                  <div>
                    <p className={LABEL}>Outcome</p>
                    <p className="text-muted-foreground">{p.cardOutcome}</p>
                  </div>
                )}
              </div>

              <ul className="mb-5 flex flex-wrap gap-2" aria-label={`${p.title} technologies`}>
                {p.tech.map((t) => (
                  <li key={t} className="rounded-md bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">{t}</li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1">
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="external_product_click"
                  data-track-label={p.title}
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
                  aria-label={`View ${p.title} live (opens in a new tab)`}
                >
                  View live <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <Link
                  href={caseStudyPath(p.slug)}
                  data-track="project_click"
                  data-track-label={p.title}
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-secondary-foreground hover:text-foreground"
                  aria-label={`Read the ${p.title} case study`}
                >
                  Case study <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Client work */}
        <div className="mt-16">
          <h3 className="mb-2 text-2xl font-medium tracking-tight">Client work</h3>
          <p className="mb-8 text-muted-foreground">Problem, what I did, technology, outcome.</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CLIENT_WORK.map((w) => (
              <article
                key={w.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/25"
              >
                <div className="mb-3 flex items-center gap-3">
                                    <h4 className="text-lg font-medium text-foreground">{w.title}</h4>
                </div>
                <dl className="mb-4 flex-1 space-y-3 text-sm leading-relaxed">
                  {w.problem && (
                    <div>
                      <dt className={LABEL}>Problem</dt>
                      <dd className="text-muted-foreground">{w.problem}</dd>
                    </div>
                  )}
                  <div>
                    <dt className={LABEL}>What I did</dt>
                    <dd className="text-muted-foreground">{w.whatIDid}</dd>
                  </div>
                  <div>
                    <dt className={LABEL}>Technology</dt>
                    <dd className="text-muted-foreground">{w.tech.join(" · ")}</dd>
                  </div>
                  {w.outcome && (
                    <div>
                      <dt className={LABEL}>Outcome</dt>
                      <dd className="text-muted-foreground">{w.outcome}</dd>
                    </div>
                  )}
                </dl>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1">
                  {w.liveUrl && (
                    <a
                      href={w.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="external_product_click"
                      data-track-label={w.title}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
                      aria-label={`View ${w.title} live (opens in a new tab)`}
                    >
                      View live <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                  {w.caseStudy && (
                    <Link
                      href={w.caseStudy}
                      data-track="project_click"
                      data-track-label={w.title}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-secondary-foreground hover:text-foreground"
                      aria-label={`Read the ${w.title} case study`}
                    >
                      Case study <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
