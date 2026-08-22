import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { companies, getCompanyBySlug } from "@/data/companies";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/home/CTABand";
import { CheckCircle, ShieldCheck, Globe, ArrowUpRight } from "lucide-react";

export function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const company = getCompanyBySlug(slug);
    if (!company) return { title: "Company Not Found" };
    return {
      title: company.name,
      description: company.tagline,
    };
  });
}

export default async function CompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) notFound();

  return (
    <>
      {/* Hero */}
      <section className="page-hero bg-mesh-dark relative overflow-hidden">
        {/* Background photo with deep dark scrim */}
        <div className="absolute inset-0 z-0">
          <Image
            src={company.heroImage}
            alt={company.name}
            fill
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-ink-900)] via-[var(--color-ink-900)]/90 to-[var(--color-ink-900)]/70" />
        </div>

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-brand-amber)]" />
                  <span className="text-[12px] font-semibold text-[var(--color-brand-amber)] uppercase tracking-wider">
                    {company.legal}
                  </span>
                </div>
                <h1 className="text-display-lg text-white font-bold mb-4 tracking-tight">
                  {company.name}
                </h1>
                <p className="text-body-lg text-white/80 max-w-2xl leading-relaxed mb-6">
                  {company.tagline}
                </p>

                {company.websiteUrl && (
                  <div className="flex flex-wrap gap-4 pt-2">
                    <a
                      href={company.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary inline-flex items-center gap-2.5 shadow-lg shadow-[var(--color-brand-orange)]/30 text-[14px]"
                    >
                      <Globe className="w-4 h-4" />
                      Visit Official Website (sentiomind.in)
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </Reveal>
            </div>

            {company.logoImage && (
              <div className="lg:col-span-4 flex justify-start lg:justify-end">
                <Reveal direction="right">
                  <div className="bg-white/95 rounded-2xl p-6 shadow-2xl border border-white/20 max-w-sm">
                    <div className="relative w-64 h-20 mb-4">
                      <Image
                        src={company.logoImage}
                        alt={`${company.name} Brand`}
                        fill
                        className="object-contain"
                      />
                    </div>
                    {company.websiteUrl && (
                      <a
                        href={company.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-4 rounded-xl bg-[var(--color-ink-900)] text-white text-[13px] font-semibold flex items-center justify-center gap-2 hover:bg-[var(--color-brand-orange)] transition-colors"
                      >
                        Launch Platform <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </Reveal>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About & Overview */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <Reveal direction="left">
                <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-3">
                  Company Overview
                </span>
                <h2 className="text-h2 text-[var(--color-brand-navy)] mb-6 font-bold">
                  About {company.name}
                </h2>
                <p className="text-body-lg text-[var(--color-body)] leading-relaxed mb-8">
                  {company.description}
                </p>

                {/* Highlights */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[var(--color-line)]">
                  {company.highlights.map((h) => (
                    <div key={h.label} className="p-4 rounded-xl bg-[var(--color-surface)]">
                      <div className="text-[12px] text-[var(--color-muted)] font-medium mb-1 uppercase tracking-wider">
                        {h.label}
                      </div>
                      <div className="text-[15px] font-bold text-[var(--color-brand-navy)]">
                        {h.value}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="right">
                <div className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-3xl p-8 shadow-sm">
                  <h3 className="text-h4 text-[var(--color-brand-navy)] mb-6 font-semibold flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[var(--color-brand-orange)]" />
                    Key Focus Areas
                  </h3>
                  <ul className="space-y-4">
                    {company.focus.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-[var(--color-brand-orange)] flex-shrink-0 mt-0.5" />
                        <span className="text-[15px] text-[var(--color-body)] font-normal leading-snug">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {company.websiteUrl && (
                    <div className="mt-8 pt-6 border-t border-[var(--color-line)]">
                      <span className="text-[12px] text-[var(--color-muted)] font-semibold uppercase tracking-wider block mb-2">
                        Official Platform Portal
                      </span>
                      <a
                        href={company.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[14px] font-bold text-[var(--color-brand-orange)] hover:underline"
                      >
                        <Globe className="w-4 h-4" />
                        sentiomind.in
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  )}

                  {company.extras && (
                    <div className="mt-8 pt-6 border-t border-[var(--color-line)]">
                      <span className="text-[12px] text-[var(--color-muted)] font-semibold uppercase tracking-wider block mb-3">
                        Brand Partners
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {company.extras.map((brand) => (
                          <span
                            key={brand}
                            className="px-3.5 py-1.5 rounded-full bg-white text-[13px] font-medium text-[var(--color-brand-navy)] border border-[var(--color-line)] shadow-xs"
                          >
                            {brand}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
