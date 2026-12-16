import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABand } from "@/components/home/CTABand";
import { TeamSection } from "@/components/home/TeamSection";
import { Shield, Sparkles, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Executive Leadership & Board",
  description:
    "Meet the leadership team behind SGRG Group — visionaries driving India's infrastructure growth for over 25 years.",
};

export default function TeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero bg-mesh-dark relative overflow-hidden">
        <Image
          src="/images/page-header-bg.jpg"
          alt="SGRG Team"
          fill
          className="object-cover"
          priority
        />
        <div className="container relative z-10">
          <Reveal>
            <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-3">
              Executive Governance
            </span>
            <h1 className="text-display-lg text-white mb-4">
              Leadership That Powers India
            </h1>
            <p className="text-body-lg text-white/80 max-w-2xl leading-relaxed">
              The visionary leaders steering SGRG Group&apos;s journey from a founding trading
              firm in Kanpur into a multi-vertical infrastructure, logistics, and technology conglomerate.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Team Showcase */}
      <TeamSection isFullPage={true} />

      {/* Leadership Values */}
      <section className="section-pad bg-white">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Core Governance"
              title="Principles of Leadership"
              description="Our board operates on three foundational governance pillars ensuring sustained value across all entities."
            />
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {[
              {
                icon: Shield,
                title: "Uncompromising Integrity",
                description:
                  "Transparent operations, ethical contract execution, and long-term stakeholder partnerships built over 25+ years.",
              },
              {
                icon: Sparkles,
                title: "Technological Vision",
                description:
                  "Investing in fleet telematics, AI behavioural intelligence, and digitized supply chains to lead the future of logistics.",
              },
              {
                icon: Award,
                title: "Infrastructure Impact",
                description:
                  "Every ton of aggregate delivered and every tipper mobilized directly supports the highways, bridges, and cities shaping India.",
              },
            ].map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.1}>
                  <div className="card h-full p-8">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-brand-orange)]/10 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6 text-[var(--color-brand-orange)]" />
                    </div>
                    <h4 className="text-h4 text-[var(--color-brand-navy)] font-bold mb-3">
                      {v.title}
                    </h4>
                    <p className="text-[14px] text-[var(--color-body)] leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Work With Our Team"
        title="Talk to the People Who Run It"
        description="Our leadership stays close to the work. Bring us a requirement and you will deal with people who can make the decision."
        ctaLabel="Start a Conversation"
        ctaHref="/contact"
      />
    </>
  );
}
