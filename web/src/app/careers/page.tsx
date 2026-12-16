import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABand } from "@/components/home/CTABand";
import { siteConfig } from "@/data/site";
import { Users, Rocket, Heart, ArrowRight, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join SGRG Group — explore career opportunities in infrastructure, logistics, technology, and more.",
};

const values = [
  {
    icon: Users,
    title: "Team-First Culture",
    description:
      "We believe in collaboration, mutual respect, and empowering every team member to contribute their best.",
  },
  {
    icon: Rocket,
    title: "Growth Opportunities",
    description:
      "With 5 companies spanning infrastructure, logistics, distribution, automotive, and AI — career paths are diverse and dynamic.",
  },
  {
    icon: Heart,
    title: "Impact at Scale",
    description:
      "Your work directly contributes to building India's highways, bridges, and cities — tangible impact you can be proud of.",
  },
];

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero bg-[var(--color-brand-navy)]">
        <Image
          src="/images/hero-slider-2.jpg"
          alt="Careers at SGRG"
          fill
          className="object-cover"
          priority
        />
        <div className="container">
          <Reveal>
            <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-4">
              Careers
            </span>
            <h1 className="text-display-lg text-white mb-4">
              Build Your Career With Us
            </h1>
            <p className="text-body-lg text-white/60 max-w-xl">
              Join a team that&apos;s shaping India&apos;s infrastructure landscape.
              We&apos;re always looking for talented, driven individuals to grow with us.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Culture */}
      <section className="section-pad bg-white">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Why SGRG"
              title="A Culture of Excellence"
              description="At SGRG Group, we combine the stability of a 25+ year legacy with the energy and ambition of a rapidly growing enterprise."
            />
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 mt-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.1}>
                  <div className="card h-full text-center">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--color-brand-amber)]/10 flex items-center justify-center mx-auto mb-5">
                      <Icon className="w-6 h-6 text-[var(--color-brand-amber)]" />
                    </div>
                    <h3 className="text-h4 text-[var(--color-brand-navy)] mb-3">
                      {v.title}
                    </h3>
                    <p className="text-[14px] text-[var(--color-body)]">
                      {v.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Apply CTA */}
      <section className="section-pad bg-mesh-dark relative overflow-hidden grid-overlay">
        <div className="container relative z-10 text-center max-w-2xl mx-auto">
          <Reveal>
            <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-4">
              Open Positions
            </span>
            <h2 className="text-h2 text-white mb-4">
              We&apos;re Hiring Across All Verticals
            </h2>
            <p className="text-body-lg text-white/50 mb-8">
              Whether your expertise is in logistics, operations, engineering, sales,
              or technology — send us your CV and we&apos;ll match you with the right
              opportunity across our five companies.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={`mailto:${siteConfig.contact.emailCareers}?subject=Career%20Application`}
                className="btn btn-primary"
              >
                <Mail className="w-4 h-4" />
                Send Your CV to {siteConfig.contact.emailCareers}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        eyebrow="Join SGRG Group"
        title="Build Your Career With Us"
        description="Five companies across materials, logistics, automotive, distribution and technology. Send us your CV and we will match it against what is open."
        ctaLabel="Send Your CV"
        ctaHref="/contact?topic=careers"
      />
    </>
  );
}
