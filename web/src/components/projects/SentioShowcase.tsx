import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SentioPhone } from "@/components/projects/SentioPhone";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { getCompanyBySlug } from "@/data/companies";

const points = [
  "Daily check-ins, by tap or by voice",
  "Senti, an AI companion to think out loud with",
  "Verified experts and trusted circles",
  "Compliant with the DPDP Act, 2023",
];

/** Sentio Mind is SGRG Technologies' own brand: a product, not a contract. */
export function SentioShowcase() {
  const links = getCompanyBySlug("sgrg-technologies")?.appLinks;
  return (
    <section
      id="sentio-mind"
      className="relative scroll-mt-16 overflow-hidden bg-[#0b1a2e] text-white"
    >
      <div className="relative h-[480px] sm:h-[560px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[56%]">
        <SentioPhone />
      </div>
      <div className="container relative pb-16 pt-4 lg:flex lg:min-h-[740px] lg:items-center lg:py-20">
        <Reveal className="max-w-[500px] lg:max-w-[420px] xl:max-w-[500px]">
          <Image
            src="/images/sentio-logo-light.png"
            alt="Sentio Mind"
            width={1200}
            height={376}
            className="h-auto w-[210px]"
          />
          <p className="mt-5 text-[17px] font-medium text-[#5fe0d3]">
            A product by SGRG Technologies
          </p>
          <h2 className="mt-2 text-[clamp(30px,3.4vw,48px)] font-semibold leading-[1.1]">
            Understand Yourself, At Your Own Pace
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-white/85">
            Our own wellbeing brand, live on the App Store and Google Play. It
            helps people notice how they feel, understand their patterns and
            grow a little every day.
          </p>
          <ul className="mt-6 space-y-2.5">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-[16px] leading-snug">
                <span
                  aria-hidden
                  className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-[#5fe0d3]"
                />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <StoreButtons {...links} />
          </div>
          <Link
            href="/companies/sgrg-technologies"
            className="mt-4 inline-flex items-center gap-2 py-2 text-[16px] font-medium text-[#5fe0d3] underline underline-offset-[6px] transition-colors hover:text-white"
          >
            More about Sentio Mind
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
