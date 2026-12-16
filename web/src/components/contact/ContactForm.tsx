"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Check, Copy, Mail, Phone, Send } from "lucide-react";
import { AccentRule } from "@/components/services/ServiceMotion";
import { contactTopics } from "@/data/contactTopics";
import { siteConfig } from "@/data/site";
import { getIcon } from "@/lib/icons";
import { motionConfig } from "@/lib/motion";
import { cn } from "@/lib/utils";

const { emailGeneral: email, phone } = siteConfig.contact;
const labelClass =
  "mb-1.5 block text-[15px] font-medium text-[var(--color-brand-navy)]";
const inputClass =
  "form-input !rounded-[12px] !border-[#cdd5e1] !px-4 !py-3 !text-[16px]";

/**
 * The site is static, so there is no server to receive this form. Submitting
 * writes the email for the visitor and opens it in their own mail app; the
 * confirmation says exactly that, with ways through if no mail app opens.
 */
export function ContactForm() {
  const reduced = useReducedMotion();
  const [topicValue, setTopicValue] = useState("quote");
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(
    null
  );
  const [copied, setCopied] = useState(false);
  const [fields, setFields] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // Arriving from a link such as /contact?topic=staffing
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("topic");
    if (contactTopics.some((topic) => topic.value === wanted)) {
      setTopicValue(wanted!);
    }
  }, []);

  const topic = contactTopics.find(({ value }) => value === topicValue)!;
  const mailto = (d: { subject: string; body: string }) =>
    `mailto:${email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body.replace(/\n/g, "\r\n"))}`;

  const set =
    (key: keyof typeof fields) =>
    (e: { target: { value: string } }) =>
      setFields((current) => ({ ...current, [key]: e.target.value }));

  function submit(e: FormEvent) {
    e.preventDefault();
    const next = {
      subject: `${topic.label} enquiry from ${fields.name.trim()}`,
      body: [
        fields.message.trim(),
        "",
        `Name: ${fields.name.trim()}`,
        `Email: ${fields.email.trim()}`,
        ...(fields.phone.trim() ? [`Phone: ${fields.phone.trim()}`] : []),
        `Topic: ${topic.label} (${topic.company})`,
      ].join("\n"),
    };
    setCopied(false);
    setDraft(next);
    window.location.href = mailto(next);
  }

  async function copy() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${email}\nSubject: ${draft.subject}\n\n${draft.body}`
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const swap = {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
    transition: { duration: reduced ? 0 : 0.35, ease: motionConfig.ease },
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.08fr] lg:gap-14">
      <fieldset className="min-w-0">
        <AccentRule />
        <legend className="float-left w-full text-[clamp(28px,2.8vw,40px)] font-semibold leading-[1.15] text-[var(--color-brand-navy)]">
          What Is It About?
        </legend>
        <p className="clear-both max-w-[46ch] pt-3 text-[17px] leading-relaxed text-[var(--color-body)]">
          Choose a topic and your message will name the right company.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {contactTopics.map((item) => {
            const Icon = getIcon(item.icon);
            const on = item.value === topicValue;
            return (
              <label
                key={item.value}
                className={cn(
                  "step-fade group relative flex min-h-[112px] cursor-pointer flex-col justify-between rounded-[16px] border p-4 transition-[background-color,border-color,box-shadow,translate] duration-500 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--color-brand-orange)] motion-safe:hover:-translate-y-1",
                  on
                    ? "border-[var(--color-brand-navy)] bg-[var(--color-brand-navy)] text-white shadow-[0_18px_34px_-20px_rgba(20,33,61,0.9)]"
                    : "border-[var(--color-line)] bg-white text-[var(--color-brand-navy)] hover:border-[var(--color-brand-orange)]"
                )}
              >
                <input
                  type="radio"
                  name="topic"
                  value={item.value}
                  checked={on}
                  onChange={() => setTopicValue(item.value)}
                  className="sr-only"
                />
                <Icon
                  aria-hidden
                  strokeWidth={1.6}
                  className={cn(
                    "step-fade h-7 w-7 transition-[color,scale] duration-500 motion-safe:group-hover:scale-110",
                    on
                      ? "text-[var(--color-brand-amber)]"
                      : "text-[var(--color-brand-orange)]"
                  )}
                />
                <span className="mt-3">
                  <span className="block text-[16px] font-semibold leading-tight sm:text-[17px]">
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "step-fade mt-1 block text-[14px] leading-tight transition-colors duration-500",
                      on ? "text-white/75" : "text-[var(--color-body)]"
                    )}
                  >
                    {item.company}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="self-start rounded-[24px] bg-white p-6 shadow-[0_26px_60px_-34px_rgba(20,33,61,0.5)] md:p-9">
        <AnimatePresence mode="wait" initial={false}>
          {draft ? (
            <motion.div key="ready" {...swap} role="status">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-brand-orange)] text-white">
                <Mail aria-hidden className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-[clamp(26px,2.4vw,34px)] font-semibold leading-tight text-[var(--color-brand-navy)]">
                One Last Step: Press Send
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-[var(--color-body)]">
                Your message should now be open in your email app, addressed to{" "}
                <strong className="font-semibold text-[var(--color-brand-navy)]">
                  {email}
                </strong>
                . It reaches us once you press send there.
              </p>
              <p className="mt-6 text-[16px] font-medium text-[var(--color-brand-navy)]">
                Email app didn&apos;t open?
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <button type="button" onClick={copy} className="btn btn-primary">
                  {copied ? (
                    <Check aria-hidden className="h-4 w-4" />
                  ) : (
                    <Copy aria-hidden className="h-4 w-4" />
                  )}
                  {copied ? "Message copied" : "Copy message"}
                </button>
                <a href={mailto(draft)} className="btn btn-ghost">
                  Try again
                </a>
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="btn btn-ghost"
                >
                  <Phone aria-hidden className="h-4 w-4" />
                  Call us
                </a>
              </div>
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="mt-6 inline-flex items-center gap-2 py-2 text-[16px] font-medium text-[var(--color-brand-navy)] underline decoration-[var(--color-brand-orange)] decoration-2 underline-offset-[6px]"
              >
                <ArrowLeft aria-hidden className="h-4 w-4" />
                Edit my message
              </button>
            </motion.div>
          ) : (
            <motion.form key="form" {...swap} onSubmit={submit}>
              <h2 className="text-[clamp(24px,2.2vw,30px)] font-semibold leading-tight text-[var(--color-brand-navy)]">
                Write to Us
              </h2>
              <p className="mt-1.5 text-[16px] text-[var(--color-body)]">
                Topic:{" "}
                <span className="font-medium text-[#C2410C]">{topic.label}</span>
                , {topic.company}
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="contact-name" className={labelClass}>
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={fields.name}
                    onChange={set("name")}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={fields.email}
                    onChange={set("email")}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className={labelClass}>
                    Phone{" "}
                    <span className="font-normal text-[var(--color-body)]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    value={fields.phone}
                    onChange={set("phone")}
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={6}
                    maxLength={1500}
                    value={fields.message}
                    onChange={set("message")}
                    placeholder={topic.prompt}
                    className={cn(inputClass, "resize-y")}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary group mt-6 w-full">
                Continue in Email
                <Send
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                />
              </button>
              <p className="mt-3 text-center text-[15px] leading-snug text-[var(--color-body)]">
                This opens your email app with the message ready to send.
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
