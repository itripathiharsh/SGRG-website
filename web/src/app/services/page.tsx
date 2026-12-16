import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ServicesExplorer } from "@/components/services/ServicesExplorer";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CarFront,
  Layers,
  MapPin,
  Mountain,
  Network,
  Package,
  ShoppingCart,
  Smartphone,
  TrafficCone,
  Truck,
  Users,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SGRG Group services: construction materials, infrastructure logistics, Tata Motors commercial vehicle servicing, white goods and mobile distribution, staffing and payroll, and digital products.",
};

const facts = [
  { icon: Layers, value: "5", label: "Companies" },
  { icon: Network, value: "2", label: "Service divisions" },
  { icon: CalendarDays, value: "1997", label: "Trading since" },
  { icon: MapPin, value: "5", label: "Hubs across UP" },
];

const chain = [
  { icon: Mountain, label: "Source Materials" },
  { icon: Truck, label: "Move & Deliver" },
  { icon: Wrench, label: "Service & Maintain" },
  { icon: Package, label: "Distribute to Market" },
  { icon: Users, label: "Power with People" },
  { icon: Smartphone, label: "Build with Technology" },
];

const industries = [
  { icon: TrafficCone, label: "Infrastructure & Highways" },
  { icon: Building2, label: "Construction & EPC" },
  { icon: Truck, label: "Transport & Logistics" },
  { icon: CarFront, label: "Automotive & Fleet" },
  { icon: ShoppingCart, label: "Consumer Distribution" },
  { icon: Users, label: "Industrial Workforce" },
];

export default function ServicesPage() {
  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden bg-[#0b1a2e]">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[70%]">
          <Image
            src="/images/services-hero.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover object-[78%_50%] lg:object-[82%_70%] lg:[mask-image:linear-gradient(90deg,transparent_4%,rgba(0,0,0,0.35)_26%,#000_46%)]"
          />
          <div className="absolute inset-0 bg-[#0b1a2e]/75 lg:hidden" />
        </div>

        <div className="container relative z-10 pb-28 pt-32 lg:pb-32 lg:pt-36">
          <Reveal>
            <div className="max-w-[600px]">
              <span className="text-eyebrow text-[var(--color-brand-orange)]">
                Services
              </span>
              <h1 className="mt-3 text-[clamp(36px,3.7vw,54px)] font-semibold leading-[1.06] tracking-[-0.015em] text-white">
                End-to-end capabilities. <br className="hidden sm:block" />
                Across{" "}
                <span className="text-[var(--color-brand-orange)]">
                  industries.
                </span>
              </h1>
              <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-white/85">
                From infrastructure materials and fleet logistics to
                distribution, vehicle servicing, staffing and technology, SGRG
                keeps businesses moving.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a href="#our-services" className="btn btn-primary">
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#how-we-work"
                  className="py-2 text-[16px] font-medium text-white underline decoration-[var(--color-brand-orange)] decoration-2 underline-offset-[6px] transition-colors hover:text-[var(--color-brand-amber)]"
                >
                  How We Work
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── Facts, overlapping the hero ─── */}
      <div className="relative z-10 bg-[#f8f8f8]">
        <div className="container">
          <Reveal className="-translate-y-16">
            <dl className="-mb-16 grid grid-cols-2 gap-y-6 rounded-[24px] bg-white px-5 py-6 shadow-[0_22px_50px_-26px_rgba(20,33,61,0.45)] lg:grid-cols-4 lg:divide-x lg:divide-[var(--color-line)] lg:px-4 lg:py-7">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[auto_1fr] content-center items-center gap-x-3.5 sm:gap-x-5 lg:px-7"
                >
                  <fact.icon
                    aria-hidden
                    strokeWidth={1.6}
                    className="col-start-1 row-span-2 row-start-1 h-8 w-8 text-[var(--color-brand-orange)] sm:h-10 sm:w-10"
                  />
                  <dt className="col-start-2 row-start-2 text-[15px] leading-snug text-[var(--color-body)]">
                    {fact.label}
                  </dt>
                  <dd className="col-start-2 row-start-1 text-[24px] font-semibold leading-tight text-[var(--color-brand-navy)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>

      <ServicesExplorer />

      {/* ─── How the companies connect ─── */}
      <section
        id="how-we-work"
        className="scroll-mt-16 border-t border-[var(--color-line)] bg-[#f8f8f8] pb-16 pt-16 md:pb-20"
      >
        <div className="container grid gap-10 lg:grid-cols-[4fr_8fr] lg:items-center lg:gap-12">
          <Reveal>
            <span className="mb-4 block h-[3px] w-10 bg-[var(--color-brand-orange)]" />
            <h2 className="text-[clamp(26px,2.4vw,32px)] font-semibold leading-[1.18] text-[var(--color-brand-navy)]">
              One Group. Multiple Capabilities. Connected Execution.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[var(--color-body)]">
              Our businesses work together, so one team can source the material,
              move it, keep the vehicles running and staff the site.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-0 lg:border-l lg:border-[var(--color-brand-navy)]/20 lg:pl-8">
            {chain.map((step, i) => (
              <StaggerItem key={step.label} className="relative text-center">
                <span className="mx-auto flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-[var(--color-line)] bg-white shadow-[0_12px_28px_-18px_rgba(20,33,61,0.5)]">
                  <step.icon
                    aria-hidden
                    strokeWidth={1.6}
                    className="h-8 w-8 text-[var(--color-brand-navy)]"
                  />
                </span>
                <p className="mx-auto mt-3.5 max-w-[12ch] text-[15px] font-medium leading-snug text-[var(--color-brand-navy)]">
                  {step.label}
                </p>
                {i < chain.length - 1 && (
                  <ArrowRight
                    aria-hidden
                    className="absolute -right-2.5 top-6 hidden h-5 w-5 text-[var(--color-brand-orange)] lg:block"
                  />
                )}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ─── Industries + CTA ─── */}
      <section className="relative overflow-hidden bg-[#f8f8f8] pb-16 pt-24 md:pt-28">
        {/* Starts below the top edge so no dark hairline shows above the curve. */}
        <div className="absolute inset-x-0 bottom-0 top-1 bg-[#0b1a2e]">
          <Image
            src="/images/client-apco-infratech.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[50%_45%] opacity-70"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,26,46,0.62),rgba(11,26,46,0.74)_55%,#0b1a2e)]" />
        </div>
        <svg
          aria-hidden
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 h-8 w-full md:h-14"
        >
          <path d="M0 0 H1440 V8 C1080 78 360 78 0 8 Z" fill="#f8f8f8" />
        </svg>

        <div className="container relative z-10">
          <Reveal>
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="mb-3 block h-[3px] w-10 bg-[var(--color-brand-orange)]" />
                <h2 className="text-[clamp(26px,2.4vw,32px)] font-semibold leading-tight text-white">
                  Industries We Support
                </h2>
              </div>
              <p className="text-[16px] text-white/85">
                The sectors our five companies work in every day.
              </p>
            </div>
          </Reveal>

          <Stagger className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {industries.map((industry) => (
              <StaggerItem key={industry.label}>
                <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-white/25 bg-[#0b1a2e]/35 px-3 py-6 text-center text-white">
                  <industry.icon aria-hidden strokeWidth={1.5} className="h-9 w-9" />
                  <span className="max-w-[14ch] text-[15px] font-medium leading-snug">
                    {industry.label}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-8">
            <div className="flex flex-col items-start gap-5 rounded-[24px] bg-[#e6eaf1] p-6 md:flex-row md:items-center md:px-10 md:py-7">
              <h2 className="text-[26px] font-semibold leading-tight text-[var(--color-brand-navy)] md:border-r md:border-[var(--color-brand-navy)]/30 md:py-2 md:pr-8">
                Let&apos;s Build Together
              </h2>
              <p className="flex-1 text-[16px] text-[var(--color-body)] md:pl-3">
                Discuss your project or service requirement with our team.
              </p>
              <Link href="/contact" className="btn btn-primary">
                Get in Touch
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
