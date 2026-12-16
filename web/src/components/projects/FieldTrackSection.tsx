import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Camera,
  MapPin,
  ReceiptText,
  UserCheck,
  WifiOff,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { FieldTrackConsole } from "@/components/projects/FieldTrackConsole";
import { AccentRule } from "@/components/services/ServiceMotion";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: CalendarDays,
    title: "Planned Routes",
    description: "Monthly visit plans become each field officer's daily route.",
  },
  {
    icon: MapPin,
    title: "Verified Visits",
    description: "A check-in only counts when the officer is at the outlet.",
  },
  {
    icon: Camera,
    title: "Orders & Collections",
    description: "Orders, photos and payments with proof, captured on site.",
  },
  {
    icon: ReceiptText,
    title: "Matched With Tally",
    description: "Receipts are reconciled against Tally Prime.",
  },
  {
    icon: WifiOff,
    title: "Works Offline",
    description: "Visits save without signal and sync once it returns.",
  },
  {
    icon: UserCheck,
    title: "Role-Based Access",
    description: "Field staff see only their own route and customers.",
  },
];

/**
 * FieldTrack Pro is an internal tool built for SGRG, not an SGRG product, so
 * this never links to its login page or app download.
 */
export function FieldTrackSection({
  context,
}: {
  /** "projects" tells the whole story; "distribution" is the short version. */
  context: "projects" | "distribution";
}) {
  const full = context === "projects";
  return (
    <section
      id="fieldtrack"
      className="scroll-mt-16 border-t border-[var(--color-line)] bg-[#f8f8f8] py-16 md:py-24"
    >
      <div className="container">
        <Reveal className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-14">
          <div>
            <AccentRule />
            <h2 className="max-w-[15em] text-[clamp(28px,3vw,42px)] font-semibold leading-[1.12] text-[var(--color-brand-navy)]">
              {full
                ? "FieldTrack Pro: Every Outlet Visit, Accounted For"
                : "The System Behind Our Field Team"}
            </h2>
          </div>
          <div>
            <p className="max-w-[56ch] text-[17px] leading-relaxed text-[var(--color-body)]">
              {full
                ? "A field operations system built for SGRG's distribution business. It connects outlet visits, sales and collections, from the shop counter to the accounts team."
                : "Our outlet visits, orders and collections run on FieldTrack Pro, a system built for SGRG. Visits are location-verified and receipts are matched with accounts."}
            </p>
            <Link
              href={full ? "/services/distribution" : "/projects#fieldtrack"}
              className="mt-2 inline-flex items-center gap-2 py-2 text-[16px] font-medium text-[var(--color-brand-navy)] underline decoration-[var(--color-brand-orange)] decoration-2 underline-offset-[6px] transition-colors hover:text-[#C2410C]"
            >
              {full ? "See our distribution business" : "More about FieldTrack Pro"}
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <FieldTrackConsole />
        </Reveal>

        <Stagger
          className={cn(
            "mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2",
            full ? "lg:grid-cols-3" : "lg:grid-cols-4"
          )}
        >
          {(full ? features : features.slice(0, 4)).map(
            ({ icon: Icon, title, description }) => (
              <StaggerItem key={title} className="flex gap-3.5">
                <Icon
                  aria-hidden
                  strokeWidth={1.6}
                  className="mt-0.5 h-6 w-6 flex-shrink-0 text-[var(--color-brand-orange)]"
                />
                <div>
                  <h3 className="text-[18px] font-semibold leading-snug text-[var(--color-brand-navy)]">
                    {title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-normal text-[var(--color-body)]">
                    {description}
                  </p>
                </div>
              </StaggerItem>
            )
          )}
        </Stagger>
      </div>
    </section>
  );
}
