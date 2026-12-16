import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The official Sentio Mind logo on navy, with the mark's three signal arcs
 * carried outward as slow rings. Fills its (positioned) parent.
 */
export function SentioVisual({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_38%_42%,#135260_0%,#0d2c40_42%,#0b1a2e_78%)]",
        className
      )}
    >
      <div className="relative w-[72%] max-w-[440px]">
        {/* Rings start where the arcs in the logo are centred. */}
        <div
          aria-hidden
          className="absolute left-[23%] top-[38.5%] aspect-square w-[30%]"
        >
          <span className="sentio-ring" />
          <span className="sentio-ring" />
          <span className="sentio-ring" />
        </div>
        <Image
          src="/images/sentio-logo-light.png"
          alt="Sentio Mind"
          width={1200}
          height={376}
          className="relative h-auto w-full"
        />
      </div>
    </div>
  );
}
