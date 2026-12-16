import Image from "next/image";
import { Heart, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The Sentio Mind home screen on a phone, with the brand's signal rings
 * spreading from behind it. Fills its (positioned) parent.
 */
export function SentioPhone({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center",
        className
      )}
    >
      <div className="relative">
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#1b7078_0%,#11485a_34%,transparent_68%)]"
        />
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 aspect-square w-[56%]"
        >
          <span className="sentio-ring" />
          <span className="sentio-ring" />
          <span className="sentio-ring" />
        </div>
        <div className="sentio-float relative">
          <Image
            src="/images/sentio-app-home.webp"
            alt="Sentio Mind home screen, asking how you are feeling today and showing your week of check-ins"
            width={664}
            height={1240}
            className="h-[400px] w-auto max-w-none drop-shadow-[0_34px_40px_rgba(3,12,24,0.55)] sm:h-[460px] lg:h-[580px]"
          />
        </div>
        <Badge className="-left-[30%] top-[24%] lg:-left-[10%] lg:top-[12%] xl:-left-[30%] xl:top-[24%]">
          <Heart strokeWidth={1.8} className="h-6 w-6" />
        </Badge>
        <Badge className="-right-[22%] bottom-[24%] [animation-delay:-3s]">
          <Sparkles strokeWidth={1.8} className="h-6 w-6" />
        </Badge>
      </div>
    </div>
  );
}

function Badge({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "sentio-float absolute flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0b6b60] shadow-[0_16px_30px_-12px_rgba(3,12,24,0.7)]",
        className
      )}
    >
      {children}
    </span>
  );
}
