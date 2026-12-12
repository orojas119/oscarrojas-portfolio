import Link from "next/link";
import type { Metadata } from "next";
import { caseStudies } from "@/data/caseStudies";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Work · Oscar Rojas",
  description:
    "Case studies from OER Consulting: a distributor-fed B2B store, a multi-tenant SaaS platform sold through partners, and a client website revamp.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader section="Work" />
      <div className="max-w-6xl mx-auto px-6 py-16 sm:py-20 pb-40">
        <div className="mb-14">
          <h1 className="text-5xl sm:text-6xl font-black uppercase tracking-[0.1em] text-charcoal dark:text-cream leading-none">
            CASE
          </h1>
          <h1 className="text-5xl sm:text-6xl font-black uppercase tracking-[0.1em] text-charcoal dark:text-cream leading-none">
            STUDIES
          </h1>
          <p className="mt-5 max-w-2xl text-sm sm:text-base text-charcoal/60 dark:text-cream/60 leading-relaxed">
            How I take a messy real-world problem to production: the problem, the constraints,
            what I built, and what I would do differently. Each one says plainly where the work stands.
          </p>
        </div>

        <div className="border-t border-charcoal/10 dark:border-cream/10">
          {caseStudies.map((study, i) => (
            <Link
              key={study.slug}
              href={`/work/${study.slug}`}
              className="group block border-b border-charcoal/10 dark:border-cream/10"
            >
              <div className="flex items-start gap-4 sm:gap-8 py-8 transition-colors duration-300 group-hover:bg-charcoal/[0.02] dark:group-hover:bg-cream/[0.03]">
                <span className="hidden sm:block text-xs tracking-[0.25em] uppercase text-charcoal/35 dark:text-cream/35 w-12 shrink-0 pt-1">
                  0{i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-charcoal dark:text-cream leading-tight">
                    {study.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-charcoal/60 dark:text-cream/60 leading-relaxed max-w-3xl">
                    {study.tagline}
                  </p>
                  <p className="mt-3 text-xs text-charcoal/45 dark:text-cream/45">{study.status}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {study.stack.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full border border-charcoal/15 dark:border-cream/15 text-[10px] uppercase tracking-wide text-charcoal/55 dark:text-cream/55"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <span
                  aria-hidden
                  className="hidden sm:block text-xl text-charcoal/30 dark:text-cream/30 transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
