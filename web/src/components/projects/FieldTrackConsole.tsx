"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { Check, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const ROUTE = "M30 320 H150 V230 H270 V130 H400 V210 H510 V90";
const ROUTE_LENGTH = 870;

/** `at` is how far along the route the stop sits, in route units. */
const stops = [
  { x: 150, y: 230, at: 210, name: "Outlet 1", area: "Market Road" },
  { x: 270, y: 130, at: 430, name: "Outlet 2", area: "Station Square" },
  { x: 400, y: 210, at: 640, name: "Outlet 3", area: "Ring Road" },
  { x: 510, y: 90, at: 870, name: "Outlet 4", area: "Old Bazaar" },
];

/**
 * A field officer's day in FieldTrack Pro: the route draws to each outlet in
 * turn while the visit list on the phone keeps pace. Sample data only.
 */
export function FieldTrackConsole() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(
      () => setActive((current) => (current + 1) % stops.length),
      2200
    );
    return () => clearInterval(timer);
  }, [inView]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Sample FieldTrack Pro screen: a route map with four outlets beside a phone listing the day's visits and a verified check-in."
      className="overflow-hidden rounded-[24px] bg-[#0b1220] text-white shadow-[0_30px_70px_-34px_rgba(12,21,38,0.9)]"
    >
      <div aria-hidden>
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-7">
          <FieldTrackMark />
          <span className="text-[14px] text-white/70">Sample route</span>
        </div>

        <div className="grid items-center gap-6 p-5 md:grid-cols-[1.45fr_1fr] md:gap-8 md:p-7">
          <svg viewBox="0 0 560 360" className="h-auto w-full">
            <defs>
              <pattern
                id="ft-blocks"
                width="60"
                height="50"
                patternUnits="userSpaceOnUse"
                x="0"
                y="5"
              >
                <rect x="4" y="4" width="52" height="42" rx="5" fill="#131d30" />
              </pattern>
            </defs>
            <rect width="560" height="360" rx="14" fill="#0e1727" />
            <rect width="560" height="360" rx="14" fill="url(#ft-blocks)" />
            <path
              d={ROUTE}
              fill="none"
              stroke="#33415c"
              strokeWidth="6"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d={ROUTE}
              fill="none"
              stroke="#ffa515"
              strokeWidth="6"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeDasharray={ROUTE_LENGTH}
              strokeDashoffset={ROUTE_LENGTH - stops[active].at}
              className="transition-[stroke-dashoffset] duration-1000 ease-out"
            />
            <circle cx="30" cy="320" r="9" fill="#fff" />
            {stops.map((stop, i) => (
              <g key={stop.name}>
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r="44"
                  fill="#ffa515"
                  fillOpacity="0.16"
                  stroke="#ffa515"
                  strokeWidth="2"
                  className="step-fade transition-opacity duration-500"
                  opacity={i === active ? 1 : 0}
                />
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r="19"
                  stroke={i <= active ? "#ffa515" : "#56647f"}
                  strokeWidth="4"
                  fill={i <= active ? "#ffa515" : "#0b1220"}
                  className="step-fade transition-[fill,stroke] duration-500"
                />
                <text
                  x={stop.x}
                  y={stop.y + 8}
                  textAnchor="middle"
                  fontSize="22"
                  fontWeight="600"
                  fill={i <= active ? "#0b1220" : "#fff"}
                >
                  {i + 1}
                </text>
              </g>
            ))}
          </svg>

          <div className="mx-auto w-full max-w-[320px] rounded-[28px] border-[5px] border-[#26334b] bg-[#f8f8f8] p-4 text-[var(--color-brand-navy)]">
            <div className="flex items-baseline justify-between px-1">
              <p className="text-[17px] font-semibold">Today&apos;s visits</p>
              <p className="text-[14px] tabular-nums text-[var(--color-body)]">
                {active + 1} of {stops.length}
              </p>
            </div>
            <ul className="mt-3 space-y-2">
              {stops.map((stop, i) => {
                const now = i === active;
                const done = i < active;
                return (
                  <li
                    key={stop.name}
                    className={cn(
                      "step-fade flex items-center justify-between gap-3 rounded-[12px] border px-3 py-2 transition-colors duration-500",
                      now
                        ? "border-[#ffa515] bg-[#fff3dc]"
                        : "border-transparent bg-white"
                    )}
                  >
                    <span className="leading-tight">
                      <span className="block text-[15px] font-medium">
                        {stop.name}
                      </span>
                      <span className="text-[13px] text-[var(--color-body)]">
                        {stop.area}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "text-[13px] font-medium",
                        now ? "text-[#8a4b00]" : "text-[var(--color-body)]"
                      )}
                    >
                      {done ? "Done" : now ? "Checked in" : "Next"}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 flex items-center gap-2 rounded-[12px] bg-[var(--color-brand-navy)] px-3 py-2.5 text-[14px] font-medium text-white">
              <MapPin className="h-4 w-4 flex-shrink-0 text-[#ffa515]" />
              Location verified
              <Check className="ml-auto h-4 w-4 text-[#ffa515]" strokeWidth={3} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** FieldTrack Pro's own shield mark and name. */
function FieldTrackMark() {
  return (
    <span className="inline-flex items-center gap-2.5 text-[18px] font-semibold">
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8">
        <rect width="32" height="32" rx="7" fill="#1b2b4d" />
        <path
          d="M16 5L6.5 9V16C6.5 21 10.8 25.5 16 27C21.2 25.5 25.5 21 25.5 16V9Z"
          stroke="#ffa515"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M11 16.5L14.5 20L21 13"
          stroke="#ffa515"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      FieldTrack Pro
    </span>
  );
}
