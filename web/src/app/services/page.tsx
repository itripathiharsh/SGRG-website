import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABand } from "@/components/home/CTABand";
import { serviceProcess, serviceAudiences } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SGRG Group's comprehensive service offerings for constructors, manufacturers, and transporters across India.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero bg-[var(--color-brand-navy)]">
        <Image
          src="/images/hero-slider-1.jpg"
          alt="SGRG Services"
          fill
          className="object-cover"
          priority
        />
        <div className="container">
          <Reveal>
            <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-4">
              What We Do
            </span>
            <h1 className="text-display-lg text-white mb-4">
              End-to-End Infrastructure Services
            </h1>
            <p className="text-body-lg text-white/60 max-w-xl">
              From material sourcing and quality control to fleet logistics and
              distribution — tailored solutions for every stakeholder in the
              infrastructure value chain.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="section-pad bg-white">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Our Process"
              title="How We Deliver"
              description="A streamlined three-step approach that ensures quality, efficiency, and reliability at every stage."
            />
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8 mt-4">
            {serviceProcess.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.12}>
                <div className="relative text-center">
                  {/* Step number */}
                  <div className="w-16 h-16 rounded-full bg-[var(--color-brand-navy)] flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-[var(--color-brand-amber)]">
                      {step.step}
                    </span>
                  </div>
                  {/* Connector line */}
                  {i < serviceProcess.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-[var(--color-line)]" />
                  )}
                  <h3 className="text-h4 text-[var(--color-brand-navy)] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-[var(--color-body)] max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Service Audiences */}
      {serviceAudiences.map((audience, ai) => (
        <section
          key={audience.id}
          className={`section-pad ${ai % 2 === 0 ? "bg-mesh-light" : "bg-white"}`}
        >
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow={audience.label}
                title={audience.description}
              />
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
              {audience.services.map((svc, si) => (
                <Reveal key={svc.title} delay={si * 0.08}>
                  <div className="card group h-full">
                    <div className="relative h-40 -mx-[28px] -mt-[28px] mb-5 rounded-t-[14px] overflow-hidden">
                      <Image
                        src={svc.image}
                        alt={svc.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </div>
                    <h4 className="text-h4 text-[var(--color-brand-navy)] group-hover:text-[var(--color-brand-orange)] transition-colors duration-300">
                      {svc.title}
                    </h4>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CTABand />
    </>
  );
}
