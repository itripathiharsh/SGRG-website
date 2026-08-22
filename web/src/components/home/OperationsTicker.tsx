"use client";

import { Activity, Truck, MapPin, Layers, CheckCircle2 } from "lucide-react";

const tickerItems = [
  { icon: Truck, label: "Fleet Readiness", val: "500+ Active Tippers & Trucks" },
  { icon: Activity, label: "Fleet Uptime", val: "99.4% Across All Routes" },
  { icon: Layers, label: "Material Throughput", val: "10M+ Metric Tons Delivered" },
  { icon: MapPin, label: "Operational Hubs", val: "Kanpur • Lucknow • Pan-India" },
  { icon: CheckCircle2, label: "Quality Standard", val: "Verified Quarry Sourcing & Lab Tested" },
];

export function OperationsTicker() {
  const allItems = [...tickerItems, ...tickerItems];

  return (
    <div className="bg-[var(--color-ink-900)] border-y border-white/10 py-3.5 relative overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {allItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center gap-2.5 mx-8 text-[13px] font-medium tracking-wide"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--color-brand-amber)] animate-pulse" />
              <Icon className="w-4 h-4 text-[var(--color-brand-orange)]" />
              <span className="text-white/40 uppercase text-[11px] font-semibold">
                {item.label}:
              </span>
              <span className="text-white font-semibold">{item.val}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
