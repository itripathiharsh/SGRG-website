import type { Metadata } from "next";
import { Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { OfficeMap } from "@/components/contact/OfficeMap";
import { Reveal } from "@/components/motion/Reveal";
import { HeroArt, HeroCopy } from "@/components/services/ServiceMotion";
import { Hills } from "@/components/ui/Hills";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Talk to SGRG Group about materials, logistics, vehicle service, staffing, distribution or technology. Offices in Kanpur and Lucknow.",
};

const { phone, phoneServices, emailGeneral, emailServices, linkedin, instagram } =
  siteConfig.contact;

const channels = [
  {
    icon: Phone,
    label: "Call us",
    value: phone,
    href: `tel:${phone.replace(/\s/g, "")}`,
  },
  {
    icon: Phone,
    label: "Call SGRG Services",
    value: phoneServices,
    href: `tel:${phoneServices.replace(/\s/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email us",
    value: emailGeneral,
    href: `mailto:${emailGeneral}`,
  },
  {
    icon: Mail,
    label: "Email SGRG Services",
    value: emailServices,
    href: `mailto:${emailServices}`,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "SGRG Group",
    href: linkedin,
    external: true,
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@sgrg.group",
    href: instagram,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <div className="bg-[#f8f8f8]">
      <section className="relative overflow-hidden bg-[#0b1a2e]">
        <HeroArt src="/images/hero-home-photo.jpg" position="60% 55%" />
        <div className="container relative z-10 pb-32 pt-32 lg:pb-40 lg:pt-40">
          <div className="max-w-[600px]">
            <HeroCopy>
              <h1 className="max-w-[11em] text-[clamp(38px,4.4vw,62px)] font-semibold leading-[1.05] tracking-[-0.015em] text-white">
                Tell Us What You Need
              </h1>
              <p className="mt-5 max-w-[44ch] text-[18px] leading-relaxed text-white/85">
                Materials, trucks, vehicle service, staff or distribution. Tell
                us once and we will put you with the right team.
              </p>
              <a href="#message" className="btn btn-primary mt-8">
                Write to Us
              </a>
            </HeroCopy>
          </div>
        </div>
      </section>

      <div className="container relative z-10">
        <Reveal className="-translate-y-16">
          <ul className="-mb-16 grid gap-y-1 rounded-[24px] bg-white p-3 shadow-[0_22px_50px_-26px_rgba(20,33,61,0.45)] sm:grid-cols-2 lg:grid-cols-3">
            {channels.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="group flex items-center gap-4 rounded-[16px] p-4 transition-colors duration-300 hover:bg-[#fff1ea]"
                >
                  <Icon
                    aria-hidden
                    strokeWidth={1.6}
                    className="h-8 w-8 flex-shrink-0 text-[var(--color-brand-orange)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
                  />
                  <span>
                    <span className="block text-[15px] leading-tight text-[var(--color-body)]">
                      {label}
                    </span>
                    <span className="mt-1 block text-[19px] font-semibold leading-tight text-[var(--color-brand-navy)]">
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <section id="message" className="scroll-mt-16 py-16 md:py-20">
        <div className="container">
          <ContactForm />
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f8f8f8,#e4e8f1)] pb-20 pt-2">
        <Hills />
        <div className="container relative z-10">
          <Reveal>
            <OfficeMap />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
