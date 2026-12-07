"use client";

import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/shared/lib/cn";

interface VaybikLogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export function VaybikLogo({
  className,
  showText = true,
  size = "md",
}: VaybikLogoProps) {
  const logoDimensions =
    size === "sm" ? "h-9 w-9" : size === "lg" ? "h-14 w-14" : "h-10 w-10";
  const textDimensions =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <span
      className={cn("inline-flex items-center gap-2.5 select-none", className)}
    >
      <Image
        src={SITE_CONFIG.brand.logoUrl}
        alt="Vaybik"
        width={96}
        height={96}
        className={cn("rounded-lg object-cover", logoDimensions)}
      />

      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display font-bold tracking-[0.08em] text-[#231A13] uppercase",
              textDimensions,
            )}
          >
            Vaybik
          </span>
          <span className="text-[9px] font-mono tracking-[0.26em] text-[#8D6847] uppercase">
            Play &amp; Lounge
          </span>
        </span>
      )}
    </span>
  );
}
