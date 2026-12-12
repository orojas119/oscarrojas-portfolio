import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies, getCaseStudyBySlug } from "@/data/caseStudies";
import { PageHeader } from "@/components/PageHeader";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};
  return { title: `${study.title} · Oscar Rojas`, description: study.tagline };
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[10px] tracking-[0.4em] uppercase text-charcoal/40 dark:text-cream/40 mb-4">
      {children}
    </h2>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();
  const index = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <>
      <PageHeader section="Work" />
      <article className="max-w-4xl mx-auto px-6 py-16 sm:py-20 pb-40">
        <p className="text-[10px] tracking-[0.4em] uppercase text-charcoal/40 dark:text-cream/40 mb-2">
          {study.year} · {study.role}
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-charcoal dark:text-cream leading-none">
          {study.title}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-charcoal/60 dark:text-cream/60 leading-relaxed max-w-2xl">
          {study.tagline}
        </p>
        <div className="h-px my-10" style={{ backgroundColor: study.accentColor + "66" }} />

        <p className="mb-10 text-sm text-charcoal/70 dark:text-cream/70 leading-relaxed">
          <span className="font-bold text-charcoal dark:text-cream">Where it stands: </span>
          {study.status}
        </p>

        <div className="flex flex-wrap gap-2 mb-14">
          {study.stack.map((t) => (
            <span
              key={t}
              className="px-3 py-1.5 rounded-full border border-charcoal/15 dark:border-cream/15 text-[10px] uppercase tracking-wide text-charcoal/60 dark:text-cream/60"
            >
              {t}
            </span>
          ))}
        </div>

        <section className="mb-12">
          <Heading>The problem</Heading>
          <p className="text-charcoal/75 dark:text-cream/75 leading-relaxed">{study.problem}</p>
        </section>

        <section className="mb-12">
          <Heading>Constraints</Heading>
          <ul className="space-y-3">
            {study.constraints.map((c) => (
              <li key={c} className="flex gap-3 text-charcoal/75 dark:text-cream/75 leading-relaxed">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: study.accentColor }} />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12">
          <Heading>What I built</Heading>
          <div className="space-y-6">
            {study.built.map((b) => (
              <div key={b.title}>
                <h3 className="font-bold text-charcoal dark:text-cream">{b.title}</h3>
                <p className="mt-1 text-charcoal/75 dark:text-cream/75 leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        {study.testing && (
          <section className="mb-12">
            <Heading>How I tested it</Heading>
            <p className="text-charcoal/75 dark:text-cream/75 leading-relaxed">{study.testing}</p>
          </section>
        )}

        {study.decision && (
          <section className="mb-12">
            <Heading>{study.decision.title}</Heading>
            <p className="text-charcoal/75 dark:text-cream/75 leading-relaxed">{study.decision.body}</p>
          </section>
        )}

        <section className="mb-16">
          <Heading>What I would do differently</Heading>
          <ul className="space-y-3">
            {study.differently.map((d) => (
              <li key={d} className="flex gap-3 text-charcoal/75 dark:text-cream/75 leading-relaxed">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: study.accentColor }} />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/10 dark:border-cream/10 pt-8">
          <Link href="/work" className="text-xs uppercase tracking-[0.2em] text-charcoal/60 dark:text-cream/60 hover:text-charcoal dark:hover:text-cream transition-colors">
            ← All case studies
          </Link>
          <Link href={`/work/${next.slug}`} className="text-xs uppercase tracking-[0.2em] text-charcoal/60 dark:text-cream/60 hover:text-charcoal dark:hover:text-cream transition-colors">
            Next: {next.title} →
          </Link>
        </div>
      </article>
    </>
  );
}
