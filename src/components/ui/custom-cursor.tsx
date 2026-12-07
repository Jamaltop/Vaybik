"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<"default" | "interactive">("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { damping: 28, stiffness: 320, mass: 0.45 });
  const ringY = useSpring(mouseY, { damping: 28, stiffness: 320, mass: 0.45 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]',
      );
      setVariant(interactive ? "interactive" : "default");
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  return (
    <>
      {/* Outer spring ring */}
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: variant === "interactive" ? 44 : 28,
          height: variant === "interactive" ? 44 : 28,
          borderColor:
            variant === "interactive"
              ? "rgba(176, 137, 104, 0.85)"
              : "rgba(141, 104, 71, 0.5)",
          backgroundColor:
            variant === "interactive"
              ? "rgba(176, 137, 104, 0.14)"
              : "rgba(141, 104, 71, 0.04)",
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border backdrop-blur-[1px]"
      />

      {/* Crisp center dot */}
      <motion.div
        aria-hidden="true"
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: variant === "interactive" ? 0.65 : 1,
        }}
        className="pointer-events-none fixed top-0 left-0 z-[91] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B08968] shadow-[0_0_10px_#8D6847]"
      />
    </>
  );
}
