"use client";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-[680px] mb-12 md:mb-16",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "text-eyebrow inline-block mb-4",
            dark ? "text-[var(--color-brand-amber)]" : "text-[var(--color-brand-amber)]"
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "text-h2",
          dark ? "text-white" : "text-[var(--color-brand-navy)]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-body-lg",
            dark ? "text-[var(--color-muted)]" : "text-[var(--color-body)]"
          )}
          style={{ maxWidth: "68ch" }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
