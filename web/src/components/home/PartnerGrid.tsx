"use client";

import Image from "next/image";
import { partners } from "@/data/partners";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function PartnerGrid() {
  // Double the array for seamless loop
  const doubledPartners = [...partners, ...partners];

  return (
    <section className="py-16 bg-[var(--color-surface)] relative overflow-hidden">
      <div className="container mb-10">
        <Reveal>
          <SectionHeading
            eyebrow="Our Partners"
            title="Trusted Partnerships"
            description="Working with leading infrastructure contractors, manufacturers, and consumer brands across India."
          />
        </Reveal>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden">
        <div className="flex animate-marquee">
          {doubledPartners.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="flex-shrink-0 mx-8 flex items-center justify-center"
              style={{ minWidth: "140px" }}
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={120}
                height={60}
                className="object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                style={{ maxHeight: "50px" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
