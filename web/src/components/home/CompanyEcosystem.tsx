"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import {
  ArrowRight,
  Boxes,
  CalendarDays,
  Layers,
  MapPin,
  Network,
  Package,
  Smartphone,
  Store,
  Truck,
  Users,
  Wrench,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Hills } from "@/components/ui/Hills";
import { motionConfig } from "@/lib/motion";

/**
 * Label positions are percentages of the scene artwork (1758 x 1065).
 * The artwork has a blank plate under every label, so `x`, `y`, `w` and `h`
 * must keep covering those plates if a label is ever moved or resized.
 */
interface EcosystemNode {
  name: string;
  line: string;
  href: string;
  accent: string;
  /** Cropped artwork for the stacked layout on small screens. */
  thumb: string;
  /** Centre x, top y, width and min-height of the label, in %. */
  x: number;
  y: number;
  w: number;
  h: number;
  divisions?: { name: string; href: string; icon: typeof Users }[];
}

const nodes: EcosystemNode[] = [
  {
    name: "Rajendra & Company",
    line: "Construction materials trading & supply",
    href: "/companies/rajendra-company",
    accent: "#FF631B",
    thumb: "/images/ecosystem-rajendra.webp",
    x: 25.9,
    y: 22.2,
    w: 21.4,
    h: 11.9,
  },
  {
    name: "SGRG Infra Solutions",
    line: "Aggregate & fly ash transportation",
    href: "/companies/sgrg-infra-solutions",
    accent: "#1E88FF",
    thumb: "/images/ecosystem-infra.webp",
    x: 75.1,
    y: 22.2,
    w: 22,
    h: 11.9,
  },
  {
    name: "SGRG Services",
    line: "Staffing agency and white goods & mobile distribution",
    href: "/companies/sgrg-services",
    accent: "#3A9B1E",
    thumb: "/images/ecosystem-services.webp",
    x: 18.6,
    y: 54.2,
    w: 23,
    h: 23.6,
    divisions: [
      { name: "Workforce Solutions", href: "/services/staffing", icon: Users },
      { name: "Distribution", href: "/services/distribution", icon: Boxes },
    ],
  },
  {
    name: "SGRG Automobiles",
    line: "Authorised Tata Motors commercial vehicle workshop",
    href: "/companies/sgrg-automobiles",
    accent: "#7C3AED",
    thumb: "/images/ecosystem-automobiles.webp",
    x: 81.6,
    y: 55,
    w: 22.4,
    h: 12.6,
  },
  {
    name: "SGRG Technologies",
    line: "The team behind the Sentio Mind wellbeing app",
    href: "/companies/sgrg-technologies",
    accent: "#14B8A6",
    thumb: "/images/group-technologies.webp",
    x: 51.8,
    y: 76.1,
    w: 23,
    h: 12.9,
  },
];

const facts = [
  { icon: Layers, value: "5", label: "Companies" },
  { icon: Network, value: "2", label: "Service divisions" },
  { icon: CalendarDays, value: "1997", label: "Trading since" },
  { icon: MapPin, value: "5", label: "Hubs across UP" },
];

const capabilities = [
  { icon: Package, label: "Materials & Supply", href: "/services/materials-supply" },
  {
    icon: Truck,
    label: "Logistics & Mobility",
    href: "/services/logistics-transportation",
  },
  {
    icon: Wrench,
    label: "Vehicle Service",
    href: "/services/commercial-vehicle-services",
  },
  { icon: Store, label: "Distribution", href: "/services/distribution" },
  { icon: Users, label: "Workforce & Payroll", href: "/services/staffing" },
  {
    icon: Smartphone,
    label: "Technology & Digital",
    href: "/companies/sgrg-technologies",
  },
];

/** The lit outer road, traced from the artwork. */
const ROAD =
  "M1615 285 C1650 320 1674 358 1690 400 C1708 444 1722 488 1722 530 C1722 576 1712 612 1690 650 C1664 694 1632 734 1590 765 C1516 820 1426 868 1330 905 C1232 942 1126 994 1020 1003 C920 1011 820 1000 720 983 C606 962 490 928 380 895 C318 874 254 856 200 825 C140 786 88 712 60 650 C46 620 38 590 38 560";

function SceneLabel({ node }: { node: EcosystemNode }) {
  return (
    <div className="group relative flex h-full gap-[4%] rounded-[clamp(14px,1.6cqw,20px)] border border-white bg-[#fdfcfb] px-[max(12px,1.5cqw)] py-[max(10px,1.1cqw)] shadow-[0_14px_34px_-14px_rgba(20,33,61,0.45)] transition-shadow duration-500 hover:shadow-[0_20px_44px_-12px_rgba(255,99,27,0.5)] focus-within:shadow-[0_20px_44px_-12px_rgba(255,99,27,0.5)]">
      <span
        aria-hidden
        className="mt-[3px] h-[max(34px,3.6cqw)] w-1 flex-shrink-0 rounded-full"
        style={{ backgroundColor: node.accent }}
      />
      <div className="min-w-0 flex-1">
        <h3 className="text-[max(15px,1.62cqw)] font-semibold leading-tight text-[var(--color-brand-navy)]">
          <Link
            href={node.href}
            className="transition-colors duration-300 after:absolute after:inset-0 after:rounded-[inherit] group-hover:text-[var(--color-brand-orange)]"
          >
            {node.name}
          </Link>
        </h3>
        <p className="mt-1 text-[max(12.5px,1.28cqw)] leading-snug text-[var(--color-body)]">
          {node.line}
        </p>
        {node.divisions && <DivisionLinks divisions={node.divisions} />}
      </div>
    </div>
  );
}

function DivisionLinks({
  divisions,
}: {
  divisions: NonNullable<EcosystemNode["divisions"]>;
}) {
  return (
    <ul className="relative z-10 -ml-[max(10px,1.1cqw)] mt-2.5 space-y-1.5">
      {divisions.map((division) => (
        <li key={division.href}>
          <Link
            href={division.href}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--color-brand-orange)]/[0.08] px-2.5 py-1.5 text-[max(12.5px,1.2cqw)] font-medium leading-tight text-[var(--color-brand-navy)] transition-colors duration-300 hover:bg-[var(--color-brand-orange)] hover:text-white"
          >
            <division.icon className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="flex-1">{division.name}</span>
            <ArrowRight className="h-3.5 w-3.5 flex-shrink-0" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Scene() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduced = useReducedMotion();

  return (
    <div
      ref={ref}
      className="relative hidden aspect-[1758/1065] w-full lg:block"
      style={{ containerType: "inline-size" }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={isInView ? { opacity: 1, scale: 1 } : undefined}
        transition={{
          duration: reduced ? 0 : motionConfig.duration.slow,
          ease: motionConfig.ease,
        }}
      >
        <Image
          src="/images/group-scene.webp"
          alt="Illustration of the five SGRG companies connected by one road network around the SGRG Group"
          fill
          sizes="(min-width: 1280px) 66vw, 100vw"
          className="object-contain"
        />

        {/* Light travelling along the outer road */}
        <svg
          aria-hidden
          viewBox="0 0 1758 1065"
          className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden"
        >
          <path d={ROAD} pathLength={100} className="eco-pulse eco-pulse-glow" />
          <path d={ROAD} pathLength={100} className="eco-pulse eco-pulse-core" />
        </svg>

        {/* Group logo on the centre disc */}
        <div className="absolute left-[50.8%] top-[43%] flex w-[16%] -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <span
            role="img"
            aria-label="SGRG"
            className="block aspect-[450/124] w-full bg-[var(--color-brand-navy)]"
            style={{
              mask: "url(/images/logo-sgrg-full.png) center / contain no-repeat",
              WebkitMask:
                "url(/images/logo-sgrg-full.png) center / contain no-repeat",
            }}
          />
          <span className="mt-[0.4cqw] text-[2.1cqw] font-semibold leading-none text-[var(--color-brand-navy)]">
            Group
          </span>
        </div>
      </motion.div>

      {nodes.map((node, i) => (
        <div
          key={node.href}
          className="absolute -translate-x-1/2 hover:z-10"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            width: `max(${node.w}%, 204px)`,
          }}
        >
          <motion.div
            className="flex flex-col [&>*]:flex-1"
            style={{ minHeight: `${(node.h * 1065) / 1758}cqw` }}
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{
              duration: reduced ? 0 : motionConfig.duration.base,
              ease: motionConfig.ease,
              delay: reduced ? 0 : 0.35 + i * 0.1,
            }}
          >
            <SceneLabel node={node} />
          </motion.div>
        </div>
      ))}
    </div>
  );
}

/** Phones and tablets: the scene is too small to label, so each company gets its own piece of it. */
function StackedCompanies() {
  return (
    <Stagger className="grid gap-4 md:grid-cols-2 lg:hidden">
      {nodes.map((node) => (
        <StaggerItem key={node.href} className="md:last:col-span-2">
          <div className="group relative h-full overflow-hidden rounded-[20px] border border-white bg-[#fdfcfb] shadow-[0_14px_34px_-18px_rgba(20,33,61,0.4)]">
            <div className="relative h-40 overflow-hidden">
              <Image
                src={node.thumb}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex gap-3.5 p-5">
              <span
                aria-hidden
                className="mt-1 h-11 w-1 flex-shrink-0 rounded-full"
                style={{ backgroundColor: node.accent }}
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-[18px] font-semibold leading-tight text-[var(--color-brand-navy)]">
                  <Link
                    href={node.href}
                    className="after:absolute after:inset-0"
                  >
                    {node.name}
                  </Link>
                </h3>
                <p className="mt-1 text-[15px] leading-snug text-[var(--color-body)]">
                  {node.line}
                </p>
                {node.divisions && (
                  <ul className="relative z-10 mt-4 space-y-2">
                    {node.divisions.map((division) => (
                      <li key={division.href}>
                        <Link
                          href={division.href}
                          className="flex min-h-11 items-center gap-2.5 rounded-full bg-[var(--color-brand-orange)]/[0.08] px-4 text-[15px] font-medium text-[var(--color-brand-navy)]"
                        >
                          <division.icon className="h-4 w-4 text-[var(--color-brand-orange)]" />
                          <span className="flex-1">{division.name}</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function CompanyEcosystem() {
  return (
    <section
      id="companies"
      className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(100deg,#fdf3ec_0%,#f6ece9_38%,#e4e6f0_76%,#d3ddef_100%)] pb-10 pt-[clamp(64px,7vw,104px)]"
    >
      <Hills />

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 xl:grid-cols-[minmax(0,31fr)_minmax(0,69fr)] xl:gap-4">
          <Reveal className="relative z-10">
            <div className="lg:mx-auto lg:max-w-[820px] lg:text-center xl:mx-0 xl:text-left">
              <div className="flex items-center gap-4 lg:justify-center xl:justify-start">
                <span className="text-eyebrow text-[#C2410C]">
                  The SGRG Group
                </span>
                <span className="h-px w-14 lg:hidden xl:block bg-[var(--color-brand-orange)]/50" />
              </div>
              <h2 className="mt-4 text-[clamp(32px,3.3vw,56px)] font-semibold leading-[1.08] tracking-[-0.015em] text-[var(--color-brand-navy)]">
                A Diversified Group Powering India&apos;s{" "}
                <span className="text-[var(--color-brand-orange)]">
                  Infrastructure
                </span>
              </h2>
              <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-[var(--color-body)] lg:mx-auto xl:mx-0">
                Five companies, one ecosystem: materials, fleet logistics,
                vehicle service, staffing, distribution and technology.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 xl:grid-cols-2">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col lg:items-center xl:items-start"
                  >
                    <fact.icon
                      aria-hidden
                      strokeWidth={1.6}
                      className="h-6 w-6 text-[var(--color-brand-orange)]"
                    />
                    <dt className="order-3 text-[14px] leading-snug text-[var(--color-body)]">
                      {fact.label}
                    </dt>
                    <dd className="order-2 mt-2 text-[22px] font-semibold leading-tight text-[var(--color-brand-navy)]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 lg:justify-center xl:justify-start">
                <Link
                  href="/services"
                  className="btn bg-[var(--color-brand-navy)] text-white hover:-translate-y-0.5 hover:bg-[var(--color-brand-blue)]"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about#journey"
                  className="py-2 text-[15px] font-medium text-[var(--color-brand-navy)] underline decoration-[var(--color-brand-orange)] decoration-2 underline-offset-[6px] transition-colors hover:text-[#C2410C]"
                >
                  See Our Journey
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="min-w-0">
            <Scene />
            <StackedCompanies />
          </div>
        </div>

        {/* Integrated capabilities */}
        <Reveal className="mt-10 lg:mt-8">
          <div className="rounded-[28px] border border-white/80 bg-white/75 px-5 py-5 shadow-[0_20px_50px_-24px_rgba(20,33,61,0.45)] backdrop-blur-md lg:flex lg:items-center lg:rounded-full lg:px-10 lg:py-4">
            <h3 className="border-l-[3px] border-[var(--color-brand-orange)] pl-4 text-[19px] font-semibold leading-tight text-[var(--color-brand-navy)] lg:border-l-0 lg:border-r-[3px] lg:pl-0 lg:pr-6">
              Integrated <br className="hidden lg:block" />
              Capabilities
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:mt-0 lg:flex-1 lg:grid-cols-6 lg:gap-0 lg:divide-x lg:divide-[var(--color-brand-navy)]/15 lg:pl-4">
              {capabilities.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex h-full flex-col items-center gap-2 rounded-2xl px-2 py-3 text-center text-[14px] font-medium leading-tight text-[var(--color-brand-navy)] transition-colors duration-300 hover:text-[#C2410C]"
                  >
                    <item.icon strokeWidth={1.6} className="h-7 w-7" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
