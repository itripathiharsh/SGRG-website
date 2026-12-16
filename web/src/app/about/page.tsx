import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp } from "@/components/ui/CountUp";
import { CTABand } from "@/components/home/CTABand";
import { JourneyTimeline } from "@/components/about/JourneyTimeline";
import { Shield, Target, Eye, Clock, Users, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story of SGRG Group — over 25 years of building India's infrastructure backbone through materials trading, logistics, and technology.",
};

const pillars = [
  {
    icon: Shield,
    title: "Reliability",
    description: "Consistent, on-time material delivery to India's most demanding infrastructure projects.",
  },
  {
    icon: Target,
    title: "Scale",
    description: "500+ trucks, 1000+ affiliated vehicles, and 50+ manufacturing partners across India.",
  },
  {
    icon: Eye,
    title: "Quality",
    description: "Rigorous quality control at every stage — from raw material sourcing to final delivery.",
  },
];

/**
 * Company launch years confirmed by SGRG, 13 Dec 2026.
 * The previous list (2005/2010/2014/2017) was invented and has been removed.
 */
const milestones = [
  {
    year: "1997",
    name: "Rajendra & Company",
    era: "Foundation",
    event:
      "The founding venture. Construction materials trading begins in Kanpur, supplying aggregates, sand and cement to regional contractors.",
    icon: "Boxes",
    href: "/companies/rajendra-company",
  },
  {
    year: "2020",
    name: "SGRG Automobiles",
    era: "Diversification",
    event:
      "Authorised Tata Motors commercial vehicle workshop established — bringing fleet maintenance in-house and opening a service business of its own.",
    icon: "Wrench",
    href: "/companies/sgrg-automobiles",
  },
  {
    year: "2022",
    name: "SGRG Infra Solutions",
    era: "Diversification",
    event:
      "Launched to handle aggregate and fly ash transportation at scale, formalising the group's heavy logistics capability.",
    icon: "Truck",
    href: "/companies/sgrg-infra-solutions",
  },
  {
    year: "2024",
    name: "SGRG Services",
    era: "Diversification",
    event:
      "Formed as a white goods and mobile distribution house, taking leading consumer brands across Uttar Pradesh and Uttarakhand.",
    icon: "Store",
    href: "/services/distribution",
  },
  {
    year: "2025",
    name: "SGRG Technologies",
    era: "Diversification",
    event:
      "The innovation arm, developing Sentio Mind — an AI-powered behavioural intelligence platform.",
    icon: "Gauge",
    href: "/companies/sgrg-technologies",
  },
  {
    year: "2026",
    name: "SGRG Workforce Solutions",
    era: "Today",
    event:
      "The staffing division launches, turning 25+ years of hiring and managing our own teams into a service for clients.",
    icon: "Users",
    href: "/services/staffing",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero bg-[var(--color-brand-navy)]">
        <Image
          src="/images/hero-slider-2.jpg"
          alt="SGRG Group Infrastructure"
          fill
          className="object-cover"
          priority
        />
        <div className="container">
          <Reveal>
            <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-4">
              Our Story
            </span>
            <h1 className="text-display-lg text-white mb-4">
              Building India&apos;s Infrastructure
              <br />
              <span className="text-[var(--color-brand-amber)]">Since 1997</span>
            </h1>
            <p className="text-body-lg text-white/60 max-w-xl">
              What began as a single construction materials trading firm in Kanpur has
              grown into a diversified group of five companies powering India&apos;s
              largest infrastructure projects.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal direction="left">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
                <Image
                  src="/images/infra-photo-2.jpg"
                  alt="SGRG Operations"
                  fill
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal direction="right">
              <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-4">
                Who We Are
              </span>
              <h2 className="text-h2 text-[var(--color-brand-navy)] mb-6">
                Over 25 Years of Infrastructure Excellence
              </h2>
              <div className="space-y-4 text-[var(--color-body)] text-body-lg">
                <p>
                  SGRG Group is a diversified Indian conglomerate rooted in construction
                  materials trading, infrastructure logistics, and technology innovation.
                  Founded in 1997 in Kanpur, Uttar Pradesh, we have steadily grown from
                  a single trading firm into a group of five specialised companies.
                </p>
                <p>
                  Today, with a fleet of 500+ trucks and tippers, partnerships with 50+
                  manufacturers, and a network of 1000+ affiliated vehicles, we are the
                  trusted supply chain backbone for India&apos;s largest infrastructure
                  contractors.
                </p>
              </div>

              {/* Mini Stats */}
              <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-[var(--color-line)]">
                {[
                  { value: 25, suffix: "+", label: "Years" },
                  { value: 5, suffix: "", label: "Companies" },
                  { value: 2000, suffix: "+", label: "Projects" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-h2 text-[var(--color-brand-navy)] font-semibold">
                      <CountUp target={s.value} suffix={s.suffix} />
                    </div>
                    <div className="text-[13px] text-[var(--color-muted)] mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="section-pad bg-mesh-light">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Our Foundation"
              title="Built on Three Pillars"
              description="Every decision we make is guided by our commitment to reliability, scale, and quality."
            />
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 mt-4">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={i * 0.1}>
                  <div className="card text-center h-full">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--color-brand-navy)]/5 flex items-center justify-center mx-auto mb-5">
                      <Icon className="w-6 h-6 text-[var(--color-brand-orange)]" />
                    </div>
                    <h3 className="text-h4 text-[var(--color-brand-navy)] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-[14px] text-[var(--color-body)]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="journey" className="scroll-mt-16 section-pad bg-mesh-dark relative overflow-hidden">
        <div className="absolute inset-0 grid-overlay" />
        <div className="absolute -top-24 right-0 glow-amber" />

        <div className="container relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="Our Journey"
              title="One Trading Firm. Five Companies."
              description="Rajendra & Company traded alone for over two decades. Since 2020 the group has added a new company almost every year."
              dark
            />
          </Reveal>

          <JourneyTimeline milestones={milestones} />
        </div>
      </section>

      {/* Vision/Mission */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            <Reveal direction="left">
              <div className="card h-full">
                <div className="w-12 h-12 rounded-2xl bg-[var(--color-brand-orange)]/10 flex items-center justify-center mb-5">
                  <Eye className="w-6 h-6 text-[var(--color-brand-orange)]" />
                </div>
                <h3 className="text-h3 text-[var(--color-brand-navy)] mb-4">Our Vision</h3>
                <p className="text-body-lg text-[var(--color-body)]">
                  To be India&apos;s most trusted integrated infrastructure supply chain partner —
                  connecting raw materials to mega projects with unmatched reliability, scale, and
                  innovation.
                </p>
              </div>
            </Reveal>

            <Reveal direction="right">
              <div className="card h-full">
                <div className="w-12 h-12 rounded-2xl bg-[var(--color-brand-amber)]/10 flex items-center justify-center mb-5">
                  <Target className="w-6 h-6 text-[var(--color-brand-amber)]" />
                </div>
                <h3 className="text-h3 text-[var(--color-brand-navy)] mb-4">Our Mission</h3>
                <p className="text-body-lg text-[var(--color-body)]">
                  To deliver quality construction materials and infrastructure logistics solutions
                  that empower India&apos;s builders, while fostering innovation through technology
                  and creating lasting value for all stakeholders.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
