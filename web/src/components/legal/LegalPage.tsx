import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import type { LegalDoc } from "@/data/legal";
import { CalendarDays, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-mesh-dark pt-36 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-60" />
        <div className="absolute -top-24 -left-24 glow-amber" />

        <div className="container relative z-10">
          <Reveal>
            <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-4">
              {doc.eyebrow}
            </span>
            <h1 className="text-display-lg text-white mb-5">{doc.title}</h1>
            <div className="rule-gradient-dark w-40 mb-6" />
            <p className="text-body-lg text-white/55 max-w-2xl mb-7">
              {doc.summary}
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/12 bg-white/[0.04]">
              <CalendarDays className="w-3.5 h-3.5 text-[var(--color-brand-amber)]" />
              <span className="text-[13px] text-white/60">
                Last updated {doc.updated}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Body */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Contents rail */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-7">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)] mb-5">
                  Contents
                </h2>
                <ol className="space-y-2.5">
                  {doc.sections.map((section, i) => (
                    <li key={section.id} className="flex gap-3">
                      <span className="numeral text-[12px] text-[var(--color-brand-orange)] pt-1 w-4 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <a
                        href={`#${section.id}`}
                        className="text-[14px] leading-snug text-[var(--color-body)] hover:text-[var(--color-brand-orange)] transition-colors"
                      >
                        {section.heading.replace(/^\d+\.\s*/, "")}
                      </a>
                    </li>
                  ))}
                </ol>

                <div className="mt-7 pt-6 border-t border-[var(--color-line)] space-y-2.5">
                  <a
                    href={`mailto:${siteConfig.contact.emailGeneral}`}
                    className="flex items-center gap-2.5 text-[13px] text-[var(--color-body)] hover:text-[var(--color-brand-orange)] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[var(--color-brand-orange)] shrink-0" />
                    {siteConfig.contact.emailGeneral}
                  </a>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="flex items-center gap-2.5 text-[13px] text-[var(--color-body)] hover:text-[var(--color-brand-orange)] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[var(--color-brand-orange)] shrink-0" />
                    {siteConfig.contact.phone}
                  </a>
                </div>
              </div>
            </aside>

            {/* Document */}
            <article className="lg:col-span-8">
              <div className="space-y-5 mb-14">
                {doc.intro.map((para, i) => (
                  <p
                    key={i}
                    className="text-body-lg text-[var(--color-body)] leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="space-y-12">
                {doc.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28"
                  >
                    <h2 className="text-h3 text-[var(--color-brand-navy)] font-semibold mb-3">
                      {section.heading}
                    </h2>
                    <div className="rule-gradient w-16 mb-5" />

                    {section.body?.map((para, i) => (
                      <p
                        key={i}
                        className="text-[15px] text-[var(--color-body)] leading-relaxed mb-4 last:mb-0"
                      >
                        {para}
                      </p>
                    ))}

                    {section.listIntro && (
                      <p className="text-[15px] text-[var(--color-body)] leading-relaxed mb-4">
                        {section.listIntro}
                      </p>
                    )}

                    {section.list && (
                      <ul className="space-y-3 mb-4">
                        {section.list.map((item, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-orange)] shrink-0 mt-2.5" />
                            <span className="text-[15px] text-[var(--color-body)] leading-relaxed">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.outro?.map((para, i) => (
                      <p
                        key={i}
                        className="text-[15px] text-[var(--color-body)] leading-relaxed mb-4 last:mb-0"
                      >
                        {para}
                      </p>
                    ))}
                  </section>
                ))}
              </div>

              <div className="mt-14 pt-8 border-t border-[var(--color-line)] flex flex-wrap items-center gap-x-6 gap-y-3">
                <span className="text-[14px] text-[var(--color-muted)]">
                  Also see:
                </span>
                <Link
                  href="/privacy-policy"
                  className="text-[14px] font-medium text-[var(--color-brand-navy)] hover:text-[var(--color-brand-orange)] transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-of-use"
                  className="text-[14px] font-medium text-[var(--color-brand-navy)] hover:text-[var(--color-brand-orange)] transition-colors"
                >
                  Terms of Use
                </Link>
                <Link
                  href="/contact"
                  className="text-[14px] font-medium text-[var(--color-brand-navy)] hover:text-[var(--color-brand-orange)] transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
