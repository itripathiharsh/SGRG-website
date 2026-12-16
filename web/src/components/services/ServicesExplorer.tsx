"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Package,
  Smartphone,
  Store,
  Truck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SentioVisual } from "@/components/companies/SentioVisual";
import { Reveal } from "@/components/motion/Reveal";
import { serviceCategories, type ServiceCategory } from "@/data/serviceCategories";
import { motionConfig } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ALL = "all";

const icons: Record<string, LucideIcon> = {
  materials: Package,
  logistics: Truck,
  vehicles: Wrench,
  distribution: Store,
  workforce: Users,
  technology: Smartphone,
};

const filters = [
  { id: ALL, label: "All Services" },
  ...serviceCategories.map(({ id, label }) => ({ id, label })),
];

export function ServicesExplorer() {
  // Starts on "all" for the static HTML; the hash is only known in the browser.
  const [active, setActive] = useState(ALL);
  const reduced = useReducedMotion();

  useEffect(() => {
    const applyHash = () => {
      const id = window.location.hash.slice(1);
      if (!serviceCategories.some((category) => category.id === id)) return;
      setActive(id);
      document.getElementById("our-services")?.scrollIntoView();
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  const select = (id: string) => {
    setActive(id);
    // Keeps the filter shareable without adding history entries or scrolling.
    window.history.replaceState(
      window.history.state,
      "",
      id === ALL ? window.location.pathname : `#${id}`
    );
  };

  const selected = serviceCategories.find((category) => category.id === active);

  return (
    <section
      id="our-services"
      className="scroll-mt-16 bg-[#f8f8f8] pb-16 pt-14 md:pb-20 md:pt-16"
    >
      <div className="container">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mb-3 block h-[3px] w-10 bg-[var(--color-brand-orange)]" />
              <h2 className="text-h2 text-[var(--color-brand-navy)]">
                Our Services
              </h2>
            </div>
            <p className="max-w-[44ch] text-[16px] leading-relaxed text-[var(--color-body)]">
              Six service lines, run by five companies. Pick one to see
              everything it includes.
            </p>
          </div>
        </Reveal>

        <LayoutGroup id="service-filters">
          <div
            role="group"
            aria-label="Filter services"
            className="mt-7 flex flex-wrap gap-2 xl:justify-between xl:rounded-full xl:border xl:border-[var(--color-line)] xl:bg-white xl:p-1.5"
          >
            {filters.map(({ id, label }) => {
              const isActive = active === id;
              const Icon = icons[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => select(id)}
                  aria-pressed={isActive}
                  className={cn(
                    "relative min-h-11 cursor-pointer rounded-full px-4 text-[15px] font-medium transition-colors duration-300",
                    isActive
                      ? "text-white"
                      : "border border-[var(--color-line)] bg-white text-[var(--color-brand-navy)] hover:text-[#C2410C] xl:border-transparent"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-pill"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full bg-[var(--color-brand-navy)]"
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    {Icon && <Icon strokeWidth={1.7} className="h-[18px] w-[18px]" />}
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduced ? 0 : motionConfig.duration.fast,
              ease: motionConfig.easeUI,
            }}
            className="mt-8"
          >
            {selected ? (
              <CategoryDetail category={selected} />
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
                {serviceCategories.map((category, i) =>
                  category.id === "technology" ? (
                    <Reveal key={category.id} className="md:col-span-2 lg:col-span-6">
                      <TechnologyBanner category={category} />
                    </Reveal>
                  ) : (
                    <Reveal
                      key={category.id}
                      delay={(i < 2 ? i : i - 2) * 0.08}
                      className={cn(
                        i < 2 ? "lg:col-span-3" : "lg:col-span-2",
                        // Five cards leave a gap in the two-column tablet grid.
                        category.id === "workforce" && "md:col-span-2"
                      )}
                    >
                      <ServiceCard category={category} large={i < 2} />
                    </Reveal>
                  )
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function CategoryImage({
  category,
  sizes,
  className,
}: {
  category: ServiceCategory;
  sizes: string;
  className?: string;
}) {
  if (!category.image) return <SentioVisual />;
  return (
    <Image
      src={category.image}
      alt={category.imageAlt ?? ""}
      fill
      sizes={sizes}
      style={{ objectPosition: category.imagePosition }}
      className={cn("object-cover", className)}
    />
  );
}

function CompanyTag({ category, dark }: { category: ServiceCategory; dark?: boolean }) {
  const Icon = icons[category.id];
  return (
    <p
      className={cn(
        "flex items-center gap-2 text-[14px] font-medium leading-tight",
        dark ? "text-white/85" : "text-[var(--color-brand-navy)]"
      )}
    >
      <Icon
        aria-hidden
        strokeWidth={1.9}
        className="h-4 w-4 flex-shrink-0 text-[var(--color-brand-orange)]"
      />
      {category.company}
    </p>
  );
}

const arrowClass =
  "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border transition-colors duration-300 group-hover:border-[var(--color-brand-orange)] group-hover:bg-[var(--color-brand-orange)] group-hover:text-white";

function ServiceCard({ category, large }: { category: ServiceCategory; large: boolean }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--color-line)] bg-white transition-shadow duration-500 hover:shadow-[0_22px_50px_-22px_rgba(20,33,61,0.4)] lg:flex-row",
        large ? "lg:min-h-[270px]" : "lg:min-h-[250px]"
      )}
    >
      <div
        className={cn(
          "relative h-52 flex-shrink-0 overflow-hidden lg:h-auto",
          large ? "lg:w-[52%]" : "lg:w-[41%]"
        )}
      >
        <CategoryImage
          category={category}
          sizes="(min-width: 1024px) 330px, (min-width: 768px) 50vw, 100vw"
          className="transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className={cn("flex flex-1 flex-col p-5", large && "lg:p-6")}>
        <CompanyTag category={category} />
        <h3
          className={cn(
            "mt-3 font-semibold leading-[1.2] text-[var(--color-brand-navy)]",
            large ? "text-[23px]" : "text-[20px]"
          )}
        >
          <Link href={category.href} className="after:absolute after:inset-0">
            {category.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-[15px] leading-normal text-[var(--color-body)]">
          {category.description}
        </p>
        <span
          aria-hidden
          className={cn(arrowClass, "ml-auto mt-auto border-[var(--color-brand-navy)]/40 text-[var(--color-brand-navy)]")}
        >
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}

function TechnologyBanner({ category }: { category: ServiceCategory }) {
  return (
    <article className="group relative overflow-hidden rounded-[22px] bg-[#0b1a2e] text-white lg:flex lg:min-h-[190px] lg:items-center">
      <div className="relative h-52 lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[46%]">
        <SentioVisual className="lg:[mask-image:linear-gradient(90deg,#000_78%,transparent)]" />
      </div>
      <div className="flex flex-col gap-6 p-6 lg:ml-[46%] lg:flex-1 lg:flex-row lg:items-center lg:py-7 lg:pl-2 lg:pr-7">
        <div className="flex-1">
          <CompanyTag category={category} dark />
          <h3 className="mt-2.5 text-[23px] font-semibold leading-tight">
            <Link href={category.href} className="after:absolute after:inset-0">
              {category.title}
            </Link>
          </h3>
          <p className="mt-2 text-[15px] leading-normal text-white/75">
            {category.description}
          </p>
        </div>
        <a
          href={category.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-white/[0.06] p-4 transition-colors duration-300 hover:border-[var(--color-brand-orange)]"
        >
          <span className="text-[16px] font-medium">{category.ctaLabel}</span>
          <ArrowUpRight aria-hidden className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}

function CategoryDetail({ category }: { category: ServiceCategory }) {
  const external = category.ctaHref.startsWith("http");
  return (
    <article className="overflow-hidden rounded-[22px] border border-[var(--color-line)] bg-white lg:grid lg:grid-cols-[5fr_7fr]">
      <div className="relative h-60 lg:h-auto lg:min-h-[440px]">
        <CategoryImage
          category={category}
          sizes="(min-width: 1024px) 500px, 100vw"
        />
      </div>
      <div className="flex flex-col p-6 md:p-9">
        <CompanyTag category={category} />
        <h3 className="text-h3 mt-3 text-[var(--color-brand-navy)]">
          {category.title}
        </h3>
        <p className="mt-3 max-w-[60ch] text-[16px] leading-relaxed text-[var(--color-body)]">
          {category.description}
        </p>
        <ul className="mt-6 grid gap-x-8 border-t border-[var(--color-line)] pt-4 sm:grid-cols-2">
          {category.services.map((service) => (
            <li
              key={service}
              className="flex items-start gap-3 py-2 text-[16px] font-medium leading-snug text-[var(--color-brand-navy)]"
            >
              <Check
                aria-hidden
                strokeWidth={2.4}
                className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--color-brand-orange)]"
              />
              {service}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
          <Link
            href={category.ctaHref}
            className="btn btn-primary"
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          >
            {category.ctaLabel}
            {external ? <ArrowUpRight className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
          </Link>
          <Link
            href={category.href}
            className="py-2 text-[15px] font-medium text-[var(--color-brand-navy)] underline decoration-[var(--color-brand-orange)] decoration-2 underline-offset-[6px] transition-colors hover:text-[#C2410C]"
          >
            {category.linkLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
