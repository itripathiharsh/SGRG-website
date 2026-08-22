"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import { MapPin, Phone, Mail, Linkedin, Instagram, Send, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactPage() {
  const [activeOffice, setActiveOffice] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      {/* Hero */}
      <section className="page-hero bg-[var(--color-brand-navy)]">
        <Image
          src="/images/page-header-bg.jpg"
          alt="Contact SGRG Group"
          fill
          className="object-cover"
          priority
        />
        <div className="container">
          <Reveal>
            <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-4">
              Get in Touch
            </span>
            <h1 className="text-display-lg text-white mb-4">
              Let&apos;s Build Together
            </h1>
            <p className="text-body-lg text-white/60 max-w-xl">
              Whether you need a material quote, fleet logistics support, or want to
              explore a partnership — we&apos;re here to help.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <Reveal direction="left">
              <div>
                <SectionHeading
                  eyebrow="Send us a Message"
                  title="Start a Conversation"
                  align="left"
                />

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="card text-center py-12"
                    >
                      <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                      <h3 className="text-h4 text-[var(--color-brand-navy)] mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-[var(--color-body)]">
                        We&apos;ll get back to you within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="text-[13px] font-medium text-[var(--color-brand-navy)] block mb-2">
                            Full Name
                          </label>
                          <input
                            type="text"
                            required
                            className="form-input"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label className="text-[13px] font-medium text-[var(--color-brand-navy)] block mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            required
                            className="form-input"
                            placeholder="you@company.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[13px] font-medium text-[var(--color-brand-navy)] block mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          className="form-input"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>

                      <div>
                        <label className="text-[13px] font-medium text-[var(--color-brand-navy)] block mb-2">
                          Subject
                        </label>
                        <select className="form-input" defaultValue="">
                          <option value="" disabled>
                            Select a topic
                          </option>
                          <option value="quote">Material Quote</option>
                          <option value="logistics">Logistics & Fleet</option>
                          <option value="partnership">Partnership Inquiry</option>
                          <option value="careers">Career Opportunity</option>
                          <option value="general">General Inquiry</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[13px] font-medium text-[var(--color-brand-navy)] block mb-2">
                          Message
                        </label>
                        <textarea
                          required
                          rows={5}
                          className="form-input resize-none"
                          placeholder="Tell us about your project or inquiry..."
                        />
                      </div>

                      <button type="submit" className="btn btn-primary w-full sm:w-auto">
                        <Send className="w-4 h-4" />
                        Send Message
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>

            {/* Office Info */}
            <Reveal direction="right">
              <div>
                <SectionHeading
                  eyebrow="Our Offices"
                  title="Visit Us"
                  align="left"
                />

                {/* Office Switcher */}
                <div className="flex gap-2 mb-6">
                  {siteConfig.offices.map((office, i) => (
                    <button
                      key={office.city}
                      onClick={() => setActiveOffice(i)}
                      className={`px-5 py-2.5 rounded-full text-[14px] font-medium transition-all duration-300 ${
                        activeOffice === i
                          ? "bg-[var(--color-brand-navy)] text-white shadow-lg shadow-[var(--color-brand-navy)]/20"
                          : "bg-[var(--color-surface)] text-[var(--color-body)] hover:bg-[var(--color-line)]"
                      }`}
                    >
                      {office.city}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeOffice}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="card"
                  >
                    <div className="flex items-start gap-4 mb-5">
                      <MapPin className="w-5 h-5 text-[var(--color-brand-orange)] flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="text-h4 text-[var(--color-brand-navy)] mb-1">
                          {siteConfig.offices[activeOffice].label}
                        </h4>
                        <p className="text-[14px] text-[var(--color-body)]">
                          {siteConfig.offices[activeOffice].address}
                        </p>
                      </div>
                    </div>

                    {/* Map embed */}
                    <div className="rounded-2xl overflow-hidden aspect-video bg-[var(--color-surface)] mb-5">
                      <iframe
                        src={`https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.offices[activeOffice].address)}&output=embed`}
                        className="w-full h-full border-0"
                        loading="lazy"
                        title={`Map of ${siteConfig.offices[activeOffice].label}`}
                      />
                    </div>

                    <a
                      href={siteConfig.offices[activeOffice].mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost text-[13px]"
                    >
                      Open in Google Maps
                    </a>
                  </motion.div>
                </AnimatePresence>

                {/* Direct Contact */}
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-brand-orange)]/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-[var(--color-brand-orange)]" />
                    </div>
                    <div>
                      <span className="text-[12px] text-[var(--color-muted)] block">
                        Phone
                      </span>
                      <a
                        href={`tel:${siteConfig.contact.phone}`}
                        className="text-[15px] text-[var(--color-brand-navy)] font-medium hover:text-[var(--color-brand-orange)] transition-colors"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-brand-orange)]/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-[var(--color-brand-orange)]" />
                    </div>
                    <div>
                      <span className="text-[12px] text-[var(--color-muted)] block">
                        General Inquiries
                      </span>
                      <a
                        href={`mailto:${siteConfig.contact.emailGeneral}`}
                        className="text-[15px] text-[var(--color-brand-navy)] font-medium hover:text-[var(--color-brand-orange)] transition-colors"
                      >
                        {siteConfig.contact.emailGeneral}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-brand-orange)]/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-[var(--color-brand-orange)]" />
                    </div>
                    <div>
                      <span className="text-[12px] text-[var(--color-muted)] block">
                        Careers
                      </span>
                      <a
                        href={`mailto:${siteConfig.contact.emailCareers}`}
                        className="text-[15px] text-[var(--color-brand-navy)] font-medium hover:text-[var(--color-brand-orange)] transition-colors"
                      >
                        {siteConfig.contact.emailCareers}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-brand-blue)]/10 flex items-center justify-center flex-shrink-0">
                      <Linkedin className="w-4 h-4 text-[var(--color-brand-blue)]" />
                    </div>
                    <div>
                      <span className="text-[12px] text-[var(--color-muted)] block">
                        LinkedIn
                      </span>
                      <a
                        href={siteConfig.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[15px] text-[var(--color-brand-navy)] font-medium hover:text-[var(--color-brand-orange)] transition-colors"
                      >
                        SGRG Group
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#E4405F]/10 flex items-center justify-center flex-shrink-0">
                      <Instagram className="w-4 h-4 text-[#E4405F]" />
                    </div>
                    <div>
                      <span className="text-[12px] text-[var(--color-muted)] block">
                        Instagram
                      </span>
                      <a
                        href={siteConfig.contact.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[15px] text-[var(--color-brand-navy)] font-medium hover:text-[#E4405F] transition-colors"
                      >
                        @sgrg.group
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
