import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { companies, getCompanyBySlug } from "@/data/companies";
import { SentioSection } from "@/components/companies/SentioSection";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABand } from "@/components/home/CTABand";
import { getIcon } from "@/lib/icons";
import { assetExists } from "@/lib/assets";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Globe,
  ShieldCheck,
  Apple,
  Play,
} from "lucide-react";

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
                <h1 className="text-display-lg text-white mb-4">
                  {company.name}
                </h1>
                <p className="text-body-lg text-white/80 max-w-2xl leading-relaxed mb-6">
                  {company.tagline}
                </p>

                {(company.websiteUrl || company.appLinks || company.servicePage) && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {company.servicePage && (
                      <Link
                        href={company.servicePage.href}
                        className="btn btn-primary inline-flex items-center gap-2.5 text-[15px]"
                      >
                        {company.servicePage.label}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                    {company.appLinks?.appStore && (
                      <a
                        href={company.appLinks.appStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary inline-flex items-center gap-2.5 shadow-lg shadow-[var(--color-brand-orange)]/30 text-[14px]"
                      >
                        <Apple className="w-[18px] h-[18px]" />
                        App Store
                      </a>
                    )}
                    {company.appLinks?.playStore && (
                      <a
                        href={company.appLinks.playStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-light inline-flex items-center gap-2.5 text-[14px]"
                      >
                        <Play className="w-4 h-4" />
                        Google Play
                      </a>
                    )}
                    {company.websiteUrl && (
                      <a
                        href={company.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-light inline-flex items-center gap-2.5 text-[14px]"
                      >
                        <Globe className="w-4 h-4" />
                        Visit Website
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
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
                        {company.appLinks ? "Open Website" : "Launch Platform"} <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </Reveal>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Divisions */}
      {company.divisions && company.divisions.length > 0 && (
        <section className="section-pad bg-mesh-light">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="Business Divisions"
                title={`Two Divisions Under ${company.name}`}
                description="Each division runs its own teams and client relationships, supported by the shared operating network of SGRG Group."
              />
            </Reveal>

            <div className="grid md:grid-cols-2 gap-6 mt-4">
              {company.divisions.map((div, i) => {
                const Icon = getIcon(div.icon);
                const hasPhoto = assetExists(div.image);
                return (
                  <Reveal key={div.id} delay={i * 0.12}>
                    <div
                      className={`card-premium group h-full flex flex-col ${
                        hasPhoto ? "!p-0" : ""
                      }`}
                    >
                      {hasPhoto && (
                        <div className="relative h-52 overflow-hidden rounded-t-[17px]">
                          <Image
                            src={div.image!}
                            alt={div.name}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-navy)]/75 via-[var(--color-brand-navy)]/15 to-transparent" />
                          <div className="absolute bottom-4 left-5 w-11 h-11 rounded-xl bg-[var(--color-brand-orange)] flex items-center justify-center shadow-lg shadow-black/25">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                        </div>
                      )}

                      <div
                        className={`flex flex-col flex-1 ${hasPhoto ? "p-8" : ""}`}
                      >
                        <div className="flex items-start gap-4 mb-5">
                          {!hasPhoto && (
                            <div className="w-12 h-12 shrink-0 rounded-xl bg-[var(--color-brand-navy)] flex items-center justify-center transition-colors duration-500 group-hover:bg-[var(--color-brand-orange)]">
                              <Icon className="w-5 h-5 text-[var(--color-brand-amber)] transition-colors duration-500 group-hover:text-white" />
                            </div>
                          )}
                          <div>
                            <h3 className="text-h3 text-[var(--color-brand-navy)] font-semibold">
                              {div.name}
                            </h3>
                            <p className="text-[13px] font-medium text-[var(--color-brand-orange)] mt-1">
                              {div.tagline}
                            </p>
                          </div>
                        </div>

                        <p className="text-[15px] text-[var(--color-body)] leading-relaxed mb-6">
                          {div.description}
                        </p>

                      <ul className="space-y-3 mb-7">
                        {div.points.map((point) => (
                          <li key={point} className="flex items-start gap-3">
                            <CheckCircle className="w-[18px] h-[18px] text-[var(--color-brand-orange)] flex-shrink-0 mt-0.5" />
                            <span className="text-[14px] text-[var(--color-body)] leading-snug">
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>

                        <Link
                          href={div.href}
                          className="mt-auto inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-brand-navy)] group-hover:text-[var(--color-brand-orange)] transition-colors"
                        >
                          Explore {div.name}
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Technologies has no separate page under /services */}
      {company.slug === "sgrg-technologies" && (
        <SentioSection websiteUrl={company.websiteUrl} />
      )}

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
                        {company.extrasLabel ?? "Brand Partners"}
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

      <CTABand {...(company.cta ?? {})} appLinks={company.appLinks} />
    </>
  );
}
