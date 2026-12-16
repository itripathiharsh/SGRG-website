import {
  ArrowUpRight,
  BookOpen,
  ChartColumn,
  HeartHandshake,
  Lock,
  MessageCircle,
  Smile,
  Target,
  Wind,
} from "lucide-react";
import { SentioVisual } from "@/components/companies/SentioVisual";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { AccentRule, ProcessFlow } from "@/components/services/ServiceMotion";

/** Feature names follow the app and sentiomind.in. */
const features = [
  {
    icon: Smile,
    title: "Check In",
    description: "Pick how you feel from the emotion wheel, or say it out loud.",
  },
  {
    icon: MessageCircle,
    title: "Senti, AI Companion",
    description: "Think out loud any time, by typing or by voice.",
  },
  {
    icon: BookOpen,
    title: "Saga, Personal Journal",
    description: "Prompts and templates for the days the page feels blank.",
  },
  {
    icon: ChartColumn,
    title: "Aura Insights",
    description: "Shows the patterns across your check-ins and journal.",
  },
  {
    icon: Wind,
    title: "Guided Exercises",
    description: "Short practices that fit the time you have.",
  },
  {
    icon: Target,
    title: "Goals & Rituals",
    description: "Small daily steps, with gentle reminders.",
  },
  {
    icon: HeartHandshake,
    title: "Care From Real People",
    description: "Verified experts, trusted circles and family.",
  },
  {
    icon: Lock,
    title: "Private by Design",
    description: "Compliant with the DPDP Act, 2023.",
  },
];

const steps = [
  { icon: "SearchCheck", label: "Notice" },
  { icon: "Brain", label: "Reflect" },
  { icon: "TrendingUp", label: "Grow" },
  { icon: "Users", label: "Connect" },
];

const headingClass =
  "font-semibold leading-[1.15] text-[var(--color-brand-navy)]";

export function SentioSection({ websiteUrl }: { websiteUrl?: string }) {
  return (
    <section id="services" className="scroll-mt-16 bg-[#f8f8f8] py-16 md:py-20">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1fr] lg:gap-14">
          <Reveal direction="left" className="h-full">
            <div className="relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-[24px] text-white">
              <SentioVisual className="pb-28" />
              <div className="relative p-7 md:p-8">
                <p className="text-[clamp(22px,2vw,27px)] font-semibold leading-tight">
                  Understand yourself.
                  <span className="block font-normal text-white/80">
                    At your own pace.
                  </span>
                </p>
                {websiteUrl && (
                  <a
                    href={websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 py-1.5 text-[16px] font-medium text-[#5fe0d3] underline underline-offset-[6px] transition-colors hover:text-white"
                  >
                    Visit sentiomind.in
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          <div>
            <AccentRule />
            <h2 className={`text-[clamp(28px,2.8vw,40px)] ${headingClass}`}>
              What We Build: Sentio Mind
            </h2>
            <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-[var(--color-body)]">
              A personal wellbeing app that brings AI, psychology, everyday
              habit science and real people together in one place.
            </p>
            <Stagger className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {features.map(({ icon: Icon, title, description }) => (
                <StaggerItem
                  key={title}
                  className="flex gap-3.5 border-t border-[var(--color-line)] py-4"
                >
                  <Icon
                    aria-hidden
                    strokeWidth={1.6}
                    className="mt-0.5 h-6 w-6 flex-shrink-0 text-[var(--color-brand-orange)]"
                  />
                  <div>
                    <h3 className="text-[17px] font-semibold leading-snug text-[var(--color-brand-navy)]">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-[15px] leading-normal text-[var(--color-body)]">
                      {description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-[var(--color-line)] pt-12 lg:grid-cols-[250px_minmax(0,1fr)] lg:items-center lg:gap-12">
          <div>
            <AccentRule />
            <h2 className={`text-[clamp(26px,2.5vw,34px)] ${headingClass}`}>
              How It Works
            </h2>
          </div>
          <ProcessFlow steps={steps} />
        </div>
      </div>
    </section>
  );
}
