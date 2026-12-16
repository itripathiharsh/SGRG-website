"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(null);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-[300ms]",
          scrolled
            ? "glass-navy py-3 shadow-xl shadow-black/25 border-b border-white/10"
            : "bg-[var(--color-ink-900)]/85 backdrop-blur-md py-4 border-b border-white/10"
        )}
      >
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative z-10 flex-shrink-0">
            <Image
              src="/images/logo-sgrg-full.png"
              alt="SGRG Group"
              width={140}
              height={40}
              className="h-10 w-auto"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {siteConfig.nav.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() =>
                  item.children && setDropdownOpen(item.label)
                }
                onMouseLeave={() => setDropdownOpen(null)}
                onFocus={() => item.children && setDropdownOpen(item.label)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setDropdownOpen(null);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setDropdownOpen(null);
                }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "px-4 py-2 text-[15px] font-medium rounded-full transition-colors duration-200 flex items-center gap-1",
                    pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(`${item.href}/`)) ||
                      (item.href === "#" && pathname.startsWith("/companies/"))
                      ? "text-[var(--color-brand-amber)]"
                      : "text-white/80 hover:text-white"
                  )}
                  aria-expanded={
                    item.children ? dropdownOpen === item.label : undefined
                  }
                  onClick={(e) => {
                    // "Companies" has no page of its own, only a menu.
                    if (item.href === "#") e.preventDefault();
                    else setDropdownOpen(null);
                  }}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                  )}
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {item.children && dropdownOpen === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
                      className="absolute top-full left-0 pt-2"
                    >
                      <div className="min-w-[240px] overflow-hidden rounded-xl border border-white/10 bg-[var(--color-ink-900)] py-2 shadow-xl shadow-black/30">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className={cn(
                              "block px-5 py-2.5 text-[14px] transition-colors duration-200",
                              pathname === child.href
                                ? "text-[var(--color-brand-amber)] bg-white/5"
                                : "text-white/80 hover:text-white hover:bg-white/5"
                            )}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="btn btn-primary max-lg:!hidden text-[14px] px-6 py-2.5"
            >
              Get in Touch
            </Link>

            <button
              className="lg:hidden text-white p-2 relative z-10"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[var(--color-ink-900)] flex flex-col pt-24 px-6 pb-8 overflow-y-auto lg:hidden"
          >
            <nav className="flex flex-col gap-1 flex-1">
              {siteConfig.nav.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1, duration: 0.3 }}
                >
                  {item.children ? (
                    <div>
                      <button
                        onClick={() =>
                          setDropdownOpen(
                            dropdownOpen === item.label ? null : item.label
                          )
                        }
                        className="w-full flex items-center justify-between text-white/80 text-lg font-medium py-3 border-b border-white/10"
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-200",
                            dropdownOpen === item.label && "rotate-180"
                          )}
                        />
                      </button>
                      <AnimatePresence>
                        {dropdownOpen === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            {[
                              ...(item.href === "#"
                                ? []
                                : [{ label: `All ${item.label}`, href: item.href }]),
                              ...item.children,
                            ].map((child) => (
                              <Link
                                key={child.label}
                                href={child.href}
                                className="block py-2.5 pl-4 text-white/60 hover:text-[var(--color-brand-amber)] text-[15px]"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        "block text-lg font-medium py-3 border-b border-white/10",
                        pathname === item.href
                          ? "text-[var(--color-brand-amber)]"
                          : "text-white/80"
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            {/* Secondary destinations — kept out of the top bar, but they
                still need a route on small screens. */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.3 }}
              className="mt-8"
            >
              <span className="text-eyebrow text-[11px] text-white/35 block mb-3">
                More
              </span>
              <div className="flex flex-wrap gap-x-5 gap-y-2.5">
                {siteConfig.secondaryNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "text-[15px] transition-colors duration-200",
                      pathname === item.href
                        ? "text-[var(--color-brand-amber)]"
                        : "text-white/55 hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <Link href="/contact" className="btn btn-primary w-full text-center">
                Get in Touch
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
