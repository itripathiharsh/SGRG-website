"use client";

import Image from "next/image";
import { partners, type Partner } from "@/data/partners";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

function PartnerMark({ partner }: { partner: Partner }) {
  return (
    <div
      className="shrink-0 mx-8 h-[58px] w-[150px] flex items-center justify-center"
      title={partner.name}
    >
      {partner.logo ? (
        <Image
          src={partner.logo}
          alt={partner.name}
          width={130}
          height={56}
          className="max-h-[52px] w-auto object-contain grayscale opacity-45 transition-all duration-500 hover:grayscale-0 hover:opacity-100"
        />
      ) : (
        // No usable artwork — a clean wordmark beats a broken image icon.
        <span className="text-[17px] font-semibold tracking-[0.06em] uppercase text-[var(--color-brand-navy)]/35 transition-colors duration-500 hover:text-[var(--color-brand-navy)]/80">
          {partner.name}
        </span>
      )}
    </div>
  );
}

function PartnerRow({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className={`flex shrink-0 items-center ${duplicate ? "marquee-duplicate" : ""}`}
      aria-hidden={duplicate || undefined}
    >
      {partners.map((partner) => (
        <PartnerMark key={partner.name} partner={partner} />
      ))}
    </div>
  );
}

export function PartnerGrid() {
  return (
    <section className="py-16 md:py-20 bg-[var(--color-surface)] relative overflow-hidden">
      <div className="container mb-12">
        <Reveal>
          <SectionHeading
            eyebrow="Our Partners"
            title="Trusted Partnerships"
            description="Working with leading infrastructure contractors, manufacturers, and consumer brands across India."
          />
        </Reveal>
      </div>

      <div
        className="marquee"
        style={
          {
            "--marquee-fade": "var(--color-surface)",
            "--marquee-duration": "48s",
          } as React.CSSProperties
        }
      >
        <div className="marquee-track">
          <PartnerRow />
          <PartnerRow duplicate />
        </div>
      </div>
    </section>
  );
}
