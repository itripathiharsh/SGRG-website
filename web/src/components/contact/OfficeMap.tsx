"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { AccentRule } from "@/components/services/ServiceMotion";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const { offices } = siteConfig;

/** Both offices beside one map; picking an office moves the map to it. */
export function OfficeMap() {
  const [active, setActive] = useState(0);
  const office = offices[active];

  return (
    <div className="grid overflow-hidden rounded-[24px] bg-[#0f2033] text-white lg:grid-cols-[0.8fr_1.2fr]">
      <div className="p-6 md:p-10">
        <AccentRule />
        <h2 className="text-[clamp(28px,2.8vw,40px)] font-semibold leading-[1.15]">
          Visit Our Offices
        </h2>
        <ul className="mt-6 space-y-3">
          {offices.map((item, i) => {
            const on = i === active;
            return (
              <li
                key={item.city}
                className={cn(
                  "step-fade rounded-[16px] border transition-colors duration-500",
                  on
                    ? "border-[var(--color-brand-orange)] bg-white/[0.07]"
                    : "border-white/15 hover:border-white/40"
                )}
              >
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(i)}
                  className="flex w-full gap-3.5 p-5 text-left"
                >
                  <MapPin
                    aria-hidden
                    strokeWidth={1.7}
                    className={cn(
                      "step-fade mt-0.5 h-6 w-6 flex-shrink-0 transition-colors duration-500",
                      on ? "text-[var(--color-brand-orange)]" : "text-white/60"
                    )}
                  />
                  <span>
                    <span className="block text-[19px] font-semibold leading-tight">
                      {item.city}
                    </span>
                    <span className="mt-0.5 block text-[15px] text-[var(--color-brand-amber)]">
                      {item.label}
                    </span>
                    <span className="mt-2 block text-[16px] leading-relaxed text-white/85">
                      {item.address}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <a
          href={office.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-6"
        >
          Get Directions to {office.city}
          <ArrowUpRight aria-hidden className="h-4 w-4" />
        </a>
      </div>
      <div className="relative min-h-[340px] bg-[#dfe5ee] lg:min-h-[520px]">
        <iframe
          key={office.city}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(office.address)}&output=embed`}
          title={`Map of the ${office.city} ${office.label.toLowerCase()}`}
          loading="lazy"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    </div>
  );
}
