"use client";

import { Activity, Truck, MapPin, Layers, CheckCircle2 } from "lucide-react";

const tickerItems = [
  { icon: Truck, label: "Fleet Readiness", val: "500+ Active Tippers & Trucks" },
  { icon: Activity, label: "Fleet Uptime", val: "99.4% Across All Routes" },
  { icon: Layers, label: "Material Throughput", val: "10M+ Metric Tons Delivered" },
  { icon: MapPin, label: "Operational Hubs", val: "Kanpur • Lucknow • Unnao • Varanasi • Gorakhpur" },
  {
    icon: CheckCircle2,
    label: "Quality Standard",
    val: "Verified Quarry Sourcing & Lab Tested",
  },
];

function TickerRow({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className={`flex shrink-0 ${duplicate ? "marquee-duplicate" : ""}`}
      aria-hidden={duplicate || undefined}
    >
      {tickerItems.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="inline-flex items-center gap-2.5 mx-8 whitespace-nowrap text-[13px] font-medium tracking-wide"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-amber)]" />
            <Icon className="w-4 h-4 text-[var(--color-brand-orange)]" />
            <span className="text-white/40 uppercase text-[11px] font-semibold">
              {item.label}:
            </span>
            <span className="text-white font-semibold">{item.val}</span>
          </div>
        );
      })}
    </div>
  );
}

export function OperationsTicker() {
  return (
    <div
      className="marquee bg-[var(--color-ink-900)] border-y border-white/10 py-3.5"
      style={
        {
          "--marquee-fade": "var(--color-ink-900)",
          "--marquee-duration": "38s",
        } as React.CSSProperties
      }
    >
      <div className="marquee-track">
        <TickerRow />
        <TickerRow duplicate />
      </div>
    </div>
  );
}
