import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { FieldTrackSection } from "@/components/projects/FieldTrackSection";
import {
  AccentRule,
  BandImage,
  HeroArt,
  HeroCopy,
  ProcessFlow,
} from "@/components/services/ServiceMotion";
import { ScrollStory } from "@/components/services/ScrollStory";
import { CountUp } from "@/components/ui/CountUp";
import { Hills } from "@/components/ui/Hills";
import {
  serviceDetails,
  type ServiceDetail as Service,
  type ServiceOffering,
} from "@/data/serviceDetails";
import { getIcon } from "@/lib/icons";
import { firstPublicImage } from "@/lib/publicImage";
import { cn } from "@/lib/utils";

const headingClass =
  "text-[clamp(26px,2.5vw,34px)] font-semibold leading-[1.15] text-[var(--color-brand-navy)]";
const ledeClass =
  "mt-4 max-w-[52ch] text-[16px] leading-relaxed text-[var(--color-body)]";
/** Heading column on the left, content on the right. */
const splitClass =
  "grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-12";

export function ServiceDetail({ service }: { service: Service }) {
  return (
    <div className="bg-[#f8f8f8]">
      <Hero service={service} />
      <Facts facts={service.facts} />
      <Offerings offerings={service.offerings} />
      {service.story && <ScrollStory story={service.story} />}
      {service.brands && <Brands brands={service.brands} />}
      <Band band={service.band} />

      <section className="py-16 md:py-20">
        <div className="container">
          <Row heading={service.process.heading}>
            <ProcessFlow steps={service.process.steps} />
          </Row>
          <div className="my-12 h-px bg-[var(--color-line)]" />
          <Row heading={service.reasons.heading}>
            <Reasons items={service.reasons.items} />
          </Row>
        </div>
      </section>

      {service.included && <Included included={service.included} />}
      {service.fieldSystem && <FieldTrackSection context="distribution" />}
      {service.sectors && <Sectors sectors={service.sectors} />}
      {service.business && <Business business={service.business} />}
      {service.coverage && <Coverage coverage={service.coverage} />}
      <Closing service={service} />
    </div>
  );
}

function Row({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div className={cn(splitClass, "lg:items-center")}>
      <div>
        <AccentRule />
        <h2 className={headingClass}>{heading}</h2>
      </div>
      {children}
    </div>
  );
}

function Hero({ service }: { service: Service }) {
  return (
    <section className="relative overflow-hidden bg-[#0b1a2e]">
      <HeroArt
        src={service.heroImage}
        position={service.heroPosition}
        narrow={service.heroNarrow}
      />
      <div className="container relative z-10 pb-28 pt-28 lg:pb-32 lg:pt-32">
        <div className="max-w-[600px]">
          <HeroCopy>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-white/80">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    Services
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li aria-current="page" className="text-white">
                  {service.navLabel}
                </li>
              </ol>
            </nav>
            <Link
              href={service.companyHref}
              className="text-eyebrow mt-8 inline-block text-[var(--color-brand-orange)] hover:text-[var(--color-brand-amber)]"
            >
              {service.company}
            </Link>
            <h1 className="mt-2 max-w-[13em] text-[clamp(36px,3.9vw,56px)] font-semibold leading-[1.06] tracking-[-0.015em] text-white">
              {service.title}
            </h1>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-white/85">
              {service.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={service.primaryCta.href} className="btn btn-primary">
                {service.primaryCta.label}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href={service.companyHref} className="btn btn-light">
                About the Company
              </Link>
            </div>
          </HeroCopy>
        </div>
      </div>
    </section>
  );
}

function Facts({ facts }: { facts: Service["facts"] }) {
  return (
    <div className="container relative z-10">
      <Reveal className="-translate-y-16">
        <dl className="-mb-16 grid grid-cols-1 gap-y-5 rounded-[24px] bg-white px-6 py-6 shadow-[0_22px_50px_-26px_rgba(20,33,61,0.45)] min-[420px]:grid-cols-2 min-[420px]:px-5 lg:grid-cols-4 lg:divide-x lg:divide-[var(--color-line)] lg:px-3 lg:py-7">
          {facts.map((fact) => {
            const Icon = getIcon(fact.icon);
            return (
              <div
                key={fact.label}
                className="grid grid-cols-[auto_1fr] content-center items-center gap-x-4 lg:px-6"
              >
                <Icon
                  aria-hidden
                  strokeWidth={1.6}
                  className="col-start-1 row-span-2 row-start-1 h-9 w-9 text-[var(--color-brand-orange)]"
                />
                <dt className="col-start-2 row-start-2 text-[15px] leading-snug text-[var(--color-body)]">
                  {fact.label}
                </dt>
                <dd className="col-start-2 row-start-1 text-[21px] font-semibold leading-tight text-[var(--color-brand-navy)]">
                  {fact.count !== undefined ? (
                    <CountUp target={fact.count} suffix={fact.suffix} />
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </Reveal>
    </div>
  );
}

function Offerings({ offerings }: { offerings: Service["offerings"] }) {
  const overlay = offerings.variant === "overlay";
  return (
    <section className="py-14 md:py-20">
      <div className={cn("container", splitClass)}>
        <div>
          <AccentRule />
          <h2 className={headingClass}>{offerings.heading}</h2>
          <p className={ledeClass}>{offerings.description}</p>
          {offerings.link && (
            <Link
              href={offerings.link.href}
              className="mt-4 inline-flex items-center gap-2 py-2 text-[16px] font-medium text-[var(--color-brand-navy)] underline decoration-[var(--color-brand-orange)] decoration-2 underline-offset-[6px] transition-colors hover:text-[#C2410C]"
            >
              {offerings.link.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
        <Stagger
          className={cn(
            "grid gap-4",
            overlay ? "sm:grid-cols-2" : "grid-cols-2",
            offerings.items.length === 3 ? "md:grid-cols-3" : "lg:grid-cols-4"
          )}
        >
          {offerings.items.map((item) => (
            <StaggerItem key={item.title}>
              {overlay ? <OverlayCard item={item} /> : <TileCard item={item} />}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function OverlayCard({ item }: { item: ServiceOffering }) {
  const Icon = getIcon(item.icon);
  return (
    <article className="group relative flex h-full min-h-[300px] flex-col justify-end overflow-hidden rounded-[18px] bg-[#0b1a2e] text-white">
      <div className="absolute inset-x-0 top-0 h-[64%] overflow-hidden">
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
          style={{ objectPosition: item.position }}
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      {/* Spans the whole card, so the photo edge never shows as a line. */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a2e] from-40% to-transparent to-80%" />
      <div className="relative p-5">
        <Icon
          aria-hidden
          strokeWidth={1.6}
          className="h-8 w-8 transition-[color,transform] duration-500 group-hover:-translate-y-1 group-hover:text-[var(--color-brand-orange)]"
        />
        <h3 className="mt-3 text-[18px] font-semibold leading-tight">
          {item.title}
        </h3>
        <p className="mt-1.5 text-[15px] leading-snug text-white/80">
          {item.description}
        </p>
      </div>
    </article>
  );
}

/** Stands in for a photo that has not been produced yet. */
function IconPanel({ icon }: { icon: string }) {
  const Icon = getIcon(icon);
  return (
    <div
      aria-hidden
      className="absolute inset-0 grid place-items-center bg-[linear-gradient(140deg,#14213d,#24365f)]"
    >
      <Icon strokeWidth={1.3} className="h-12 w-12 text-white/85" />
    </div>
  );
}

function TileCard({ item }: { item: ServiceOffering }) {
  const Icon = getIcon(item.icon);
  const image = firstPublicImage(item.image, item.fallback);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[16px] border border-[var(--color-line)] bg-white transition-shadow duration-500 hover:shadow-[0_20px_44px_-22px_rgba(20,33,61,0.5)]">
      <div className="relative aspect-[1.45] overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 230px, 50vw"
            style={{ objectPosition: item.position }}
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <IconPanel icon={item.icon} />
        )}
      </div>
      <div className="flex flex-1 items-center gap-2.5 px-3 py-3.5 sm:px-4">
        <Icon
          aria-hidden
          strokeWidth={1.6}
          className="h-6 w-6 flex-shrink-0 text-[var(--color-brand-navy)] transition-colors duration-500 group-hover:text-[var(--color-brand-orange)]"
        />
        <h3 className="text-[15px] font-semibold leading-snug text-[var(--color-brand-navy)] sm:text-[16px]">
          {item.href ? (
            <Link href={item.href} className="after:absolute after:inset-0">
              {item.title}
            </Link>
          ) : (
            item.title
          )}
        </h3>
      </div>
    </article>
  );
}

function Brands({ brands }: { brands: NonNullable<Service["brands"]> }) {
  const belt = (duplicate: boolean) => (
    <ul
      aria-hidden={duplicate || undefined}
      className={cn("flex items-center", duplicate && "marquee-duplicate")}
    >
      {/* Two sets per half, so the belt is always wider than the screen. */}
      {[0, 1].flatMap((set) =>
        brands.map((brand) => (
          <li
            key={`${set}-${brand.name}`}
            aria-hidden={set === 1 || undefined}
            className={cn(
              "px-9 text-center",
              set === 1 && "motion-reduce:hidden"
            )}
          >
            <span className="block text-[24px] font-semibold leading-tight text-[var(--color-brand-navy)]">
              {brand.name}
            </span>
            <span className="mt-1 block whitespace-nowrap text-[14px] text-[var(--color-body)]">
              {brand.category}
            </span>
          </li>
        ))
      )}
    </ul>
  );
  return (
    <section className="border-y border-[var(--color-line)] bg-white py-9">
      <h2 className="mb-6 text-center text-[17px] font-medium text-[var(--color-body)]">
        Brands we distribute
      </h2>
      <div className="marquee">
        <div className="marquee-track">
          {belt(false)}
          {belt(true)}
        </div>
      </div>
    </section>
  );
}

function Band({ band }: { band: Service["band"] }) {
  return (
    <section className="relative overflow-hidden bg-[#14273a] text-white">
      <BandImage src={band.image} alt={band.imageAlt} />
      <div className="container relative">
        <div className="py-12 lg:ml-[42%] lg:py-14 lg:pl-8">
          <Reveal>
            <p className="text-eyebrow text-[var(--color-brand-orange)]">
              {band.eyebrow}
            </p>
            <h2 className="mt-2.5 text-[clamp(26px,2.6vw,36px)] font-semibold leading-tight">
              {band.heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[16px] leading-relaxed text-white/85">
              {band.description}
            </p>
          </Reveal>
          <Stagger
            className={cn(
              "mt-8 grid grid-cols-2 gap-x-0 gap-y-7 lg:divide-x lg:divide-white/20",
              band.items.length === 5
                ? "sm:grid-cols-5 [&>*:last-child]:max-sm:col-span-2"
                : "sm:grid-cols-4"
            )}
          >
            {band.items.map((item) => {
              const Icon = getIcon(item.icon);
              return (
                <StaggerItem key={item.label} className="px-1.5 text-center">
                  <Icon
                    aria-hidden
                    strokeWidth={1.5}
                    className="mx-auto h-8 w-8"
                  />
                  <p className="mx-auto mt-3 max-w-[15ch] text-[15px] font-medium leading-snug">
                    {item.label}
                  </p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

function Reasons({ items }: { items: Service["reasons"]["items"] }) {
  return (
    <Stagger className="grid grid-cols-2 gap-x-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-0 lg:divide-x lg:divide-[var(--color-brand-navy)]/15 [&>*:last-child]:max-sm:col-span-2">
      {items.map((item) => {
        const Icon = getIcon(item.icon);
        return (
          <StaggerItem key={item.label} className="group px-2 text-center">
            <Icon
              aria-hidden
              strokeWidth={1.6}
              className="mx-auto h-8 w-8 text-[var(--color-brand-orange)] transition-transform duration-500 group-hover:-translate-y-1"
            />
            <p className="mx-auto mt-3 max-w-[15ch] text-[16px] font-medium leading-snug text-[var(--color-brand-navy)]">
              {item.label}
            </p>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}

function Included({
  included,
}: {
  included: NonNullable<Service["included"]>;
}) {
  return (
    <section
      id="included"
      className="scroll-mt-16 border-t border-[var(--color-line)] bg-white py-16 md:py-20"
    >
      <div className={cn("container", splitClass)}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <AccentRule />
          <h2 className={headingClass}>{included.heading}</h2>
          <p className={ledeClass}>{included.description}</p>
        </div>
        <Stagger className="grid gap-x-10 sm:grid-cols-2">
          {included.items.map((item) => {
            const Icon = getIcon(item.icon);
            return (
              <StaggerItem
                key={item.title}
                className="flex gap-4 border-t border-[var(--color-line)] py-6"
              >
                <Icon
                  aria-hidden
                  strokeWidth={1.6}
                  className="mt-0.5 h-6 w-6 flex-shrink-0 text-[var(--color-brand-orange)]"
                />
                <div>
                  <h3 className="text-[18px] font-semibold leading-snug text-[var(--color-brand-navy)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--color-body)]">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

function Sectors({ sectors }: { sectors: NonNullable<Service["sectors"]> }) {
  // Rows of five on desktop: one row, or three for the staffing page.
  const fives = sectors.items.length % 5 === 0;
  return (
    <section className="border-t border-[var(--color-line)] py-16 md:py-20">
      <div className={cn("container", splitClass)}>
        <div>
          <AccentRule />
          <h2 className={headingClass}>{sectors.heading}</h2>
          <p className={ledeClass}>{sectors.description}</p>
        </div>
        <Stagger
          className={cn(
            "grid grid-cols-2 gap-4",
            fives
              ? "[&>*:last-child]:max-md:col-span-2"
              : "md:grid-cols-4",
            fives &&
              (sectors.items.length > 5
                ? "md:grid-cols-3 lg:grid-cols-5"
                : "md:grid-cols-5")
          )}
        >
          {sectors.items.map((item) => {
            const Icon = getIcon(item.icon);
            const image = firstPublicImage(item.image, item.fallback);
            return (
              <StaggerItem key={item.label}>
                <div className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-[var(--color-line)] bg-white">
                  <div className="relative h-32 overflow-hidden">
                    {image ? (
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 230px, 50vw"
                        style={{ objectPosition: item.position }}
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <IconPanel icon={item.icon} />
                    )}
                  </div>
                  <div className="flex-1 px-3.5 pb-4 pt-3.5">
                    <Icon
                      aria-hidden
                      strokeWidth={1.6}
                      className="h-6 w-6 text-[var(--color-brand-orange)]"
                    />
                    <h3 className="mt-2 text-[15px] font-semibold leading-snug text-[var(--color-brand-navy)]">
                      {item.label}
                    </h3>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

function Business({
  business,
}: {
  business: NonNullable<Service["business"]>;
}) {
  return (
    <section className="border-t border-[var(--color-line)] py-16 md:py-20">
      <div className="container grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-center lg:gap-12">
        <div>
          <AccentRule />
          <h2 className={headingClass}>{business.heading}</h2>
          <p className={ledeClass}>{business.description}</p>
        </div>
        <Reveal direction="left">
          <div className="group overflow-hidden rounded-[20px] border border-[var(--color-line)] bg-white md:grid md:grid-cols-[1.15fr_1fr]">
            <div className="relative h-52 overflow-hidden md:h-auto md:min-h-[230px]">
              <Image
                src={business.image}
                alt={business.imageAlt}
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover object-left transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <ul className="flex flex-col justify-center gap-3.5 p-6 md:p-8">
              {business.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-[16px] font-medium leading-snug text-[var(--color-brand-navy)]"
                >
                  <Check
                    aria-hidden
                    strokeWidth={2.4}
                    className="mt-0.5 h-[18px] w-[18px] flex-shrink-0 text-[var(--color-brand-orange)]"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Coverage({
  coverage,
}: {
  coverage: NonNullable<Service["coverage"]>;
}) {
  return (
    <section className="border-t border-[var(--color-line)] py-16 md:py-20">
      <div className="container">
        <Row heading="Where We Distribute">
          <Stagger className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {coverage.map((place) => (
              <StaggerItem key={place.label} className="flex gap-3">
                <MapPin
                  aria-hidden
                  strokeWidth={1.7}
                  className="mt-0.5 h-6 w-6 flex-shrink-0 text-[var(--color-brand-orange)]"
                />
                <div>
                  <h3 className="text-[18px] font-semibold leading-snug text-[var(--color-brand-navy)]">
                    {place.label}
                  </h3>
                  <p className="text-[15px] leading-snug text-[var(--color-body)]">
                    {place.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Row>
      </div>
    </section>
  );
}

function Closing({ service }: { service: Service }) {
  const { closing } = service;
  const others = [
    ...serviceDetails
      .filter((other) => other.slug !== service.slug)
      .map((other) => ({
        label: other.navLabel,
        href: `/services/${other.slug}`,
      })),
    { label: "Technology", href: "/companies/sgrg-technologies" },
  ];
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f8f8f8,#e4e8f1)] pb-14 pt-14 md:pt-16">
      <Hills />
      <div className="container relative z-10">
        <Reveal>
          <div className="flex flex-col items-start gap-5 rounded-[24px] bg-[#0f2033] p-7 text-white shadow-[0_26px_60px_-28px_rgba(12,21,38,0.8)] md:flex-row md:items-center md:gap-8 md:px-10 md:py-9">
            <h2 className="max-w-[13em] text-[clamp(26px,2.5vw,34px)] font-semibold leading-[1.15]">
              {closing.heading}
            </h2>
            <span
              aria-hidden
              className="hidden h-14 w-[3px] flex-shrink-0 bg-[var(--color-brand-orange)] md:block"
            />
            <p className="max-w-[44ch] flex-1 text-[16px] leading-relaxed text-white/85">
              {closing.description}
            </p>
            <Link
              href={closing.href}
              className="btn btn-primary flex-shrink-0 md:ml-auto"
            >
              {closing.label}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <nav aria-label="Other services" className="mt-9">
          <h2 className="text-[17px] font-semibold text-[var(--color-brand-navy)]">
            Explore our other services
          </h2>
          <ul className="mt-3.5 flex flex-wrap gap-2.5">
            {others.map((other) => (
              <li key={other.href}>
                <Link
                  href={other.href}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-[15px] font-medium text-[var(--color-brand-navy)] transition-colors duration-300 hover:bg-[var(--color-brand-navy)] hover:text-white"
                >
                  {other.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
