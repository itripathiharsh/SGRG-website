import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABand } from "@/components/home/CTABand";
import { siteConfig } from "@/data/site";
import { Handshake, TrendingUp, Shield, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Be Our Associate",
  description:
    "Partner with SGRG Group — join India's largest infrastructure supply chain network as a vendor, transporter, or distribution partner.",
};

const benefits = [
  {
    icon: Handshake,
    title: "Long-Term Partnerships",
    description:
      "We build lasting relationships — most of our vendor and transporter partnerships span 5+ years.",
  },
  {
    icon: TrendingUp,
    title: "Consistent Volume",
    description:
      "With 2000+ completed projects and 250+ recurring clients, we offer steady, reliable business volume.",
  },
  {
    icon: Shield,
    title: "Transparent Operations",
    description:
      "Clear terms, on-time payments, and professional coordination at every stage of the partnership.",
  },
];

const steps = [
  {
    step: 1,
    title: "Express Interest",
    description: "Fill out the form below or contact us directly with your capabilities and experience.",
  },
  {
    step: 2,
    title: "Capability Assessment",
    description: "Our team reviews your fleet size, service area, specialisations, and operational capacity.",
  },
  {
    step: 3,
    title: "Onboarding & Partnership",
    description: "Approved partners are onboarded with clear terms, training support, and dedicated account management.",
  },
];

export default function AssociatesPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero bg-[var(--color-brand-navy)]">
        <Image
          src="/images/infra-photo-1.jpg"
          alt="Be Our Associate"
          fill
          className="object-cover"
          priority
        />
        <div className="container">
          <Reveal>
            <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-4">
              Partnership
            </span>
            <h1 className="text-display-lg text-white mb-4">
              Be Our Associate
            </h1>
            <p className="text-body-lg text-white/60 max-w-xl">
              Join India&apos;s largest infrastructure supply chain network — whether
              you&apos;re a transporter, vendor, or distributor, there&apos;s a place
              for you in the SGRG ecosystem.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad bg-white">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Why Partner With Us"
              title="The SGRG Advantage"
              description="Join a network that values reliability, offers consistent volume, and treats every partner with professionalism."
            />
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 mt-4">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <Reveal key={b.title} delay={i * 0.1}>
                  <div className="card h-full text-center">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--color-brand-orange)]/10 flex items-center justify-center mx-auto mb-5">
                      <Icon className="w-6 h-6 text-[var(--color-brand-orange)]" />
                    </div>
                    <h3 className="text-h4 text-[var(--color-brand-navy)] mb-3">
                      {b.title}
                    </h3>
                    <p className="text-[14px] text-[var(--color-body)]">
                      {b.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad bg-mesh-light">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="How It Works"
              title="Three Steps to Partnership"
            />
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8 mt-4">
            {steps.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.12}>
                <div className="text-center relative">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-brand-navy)] flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-[var(--color-brand-amber)]">
                      {s.step}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-[var(--color-line)]" />
                  )}
                  <h3 className="text-h4 text-[var(--color-brand-navy)] mb-3">
                    {s.title}
                  </h3>
                  <p className="text-[14px] text-[var(--color-body)] max-w-xs mx-auto">
                    {s.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form CTA */}
      <section className="section-pad bg-white">
        <div className="container max-w-2xl text-center">
          <Reveal>
            <h2 className="text-h2 text-[var(--color-brand-navy)] mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-body-lg text-[var(--color-body)] mb-8">
              Reach out to our partnerships team and tell us about your
              capabilities. We&apos;ll get back to you within 48 hours.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={`mailto:${siteConfig.contact.emailGeneral}?subject=Associate%20Partnership%20Inquiry`}
                className="btn btn-primary"
              >
                Email Us
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="btn btn-ghost"
              >
                Call {siteConfig.contact.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        eyebrow="Partner With Us"
        title="Become an SGRG Associate"
        description="Transporter, vendor or distribution partner — tell us what you bring and which corridor you work, and we will come back with where you fit."
        ctaLabel="Apply as an Associate"
        ctaHref="/contact?topic=partnership"
      />
    </>
  );
}
