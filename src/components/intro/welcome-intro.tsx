"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/language-context";

interface WelcomeIntroProps {
  isOpen: boolean;
  onContinue: () => void;
}

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

export function WelcomeIntro({ isOpen, onContinue }: WelcomeIntroProps) {
  const { t } = useLanguage();
  const [isExiting, setIsExiting] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -9999, y: -9999 });

  // Reset exit state & animate the sleek sanctuary calibration sweep
  useEffect(() => {
    if (!isOpen) return;
    setIsExiting(false);
    setLoadProgress(0);

    const start = performance.now();
    const duration = 750;
    let raf = 0;

    const animateLoad = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setLoadProgress(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(animateLoad);
      }
    };

    raf = requestAnimationFrame(animateLoad);
    return () => cancelAnimationFrame(raf);
  }, [isOpen]);

  // Subtle GPU-lightweight crimson/obsidian particle field
  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const palette = [
      "rgba(176, 137, 104, 0.85)",
      "rgba(141, 104, 71, 0.75)",
      "rgba(200, 168, 130, 0.7)",
      "rgba(244, 238, 240, 0.35)",
    ];

    const count = width < 640 ? 28 : 54;
    const embers: Ember[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(0.2 + Math.random() * 0.55),
      radius: 1 + Math.random() * 2.2,
      alpha: 0.25 + Math.random() * 0.65,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e: MouseEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of embers) {
        const dx = pointerRef.current.x - p.x;
        const dy = pointerRef.current.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 150 && dist > 1) {
          p.vx -= (dx / dist) * 0.015;
          p.vy -= (dy / dist) * 0.015;
        }

        p.x += p.vx;
        p.y += p.vy;

        p.vx *= 0.99;
        if (p.vy > -0.15) p.vy -= 0.004;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
          p.vy = -(0.2 + Math.random() * 0.55);
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "rgba(176, 137, 104, 0.7)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handlePointerMove);
    };
  }, [isOpen]);

  const handleEnterSite = () => {
    if (isExiting) return;
    setIsExiting(true);
    window.setTimeout(() => {
      onContinue();
    }, 680);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="vaybik-welcome-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to Vaybik"
          initial={{ opacity: 1 }}
          animate={
            isExiting ? { opacity: 0, scale: 1.06 } : { opacity: 1, scale: 1 }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#FAF7F2] px-6 text-center"
        >
          {/* Particle Canvas */}
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 z-0"
          />

          {/* Ambient Burgundy Radial Atmosphere */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            <div className="absolute inset-0 vaybik-grid-bg opacity-35 [mask-image:radial-gradient(circle_at_center,#000_25%,transparent_80%)]" />
            <motion.div
              animate={{
                scale: [1, 1.14, 1],
                opacity: [0.32, 0.5, 0.32],
              }}
              transition={{
                duration: 7,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="absolute top-1/2 left-1/2 h-[420px] w-[420px] sm:h-[620px] sm:w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(176,137,104,0.3)_0%,rgba(93,75,61,0.18)_42%,transparent_72%)] blur-3xl"
            />

            {/* Orbital Geometric Rings */}
            <motion.svg
              viewBox="0 0 600 600"
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{
                duration: 46,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              className="absolute top-1/2 left-1/2 h-[360px] w-[360px] sm:h-[580px] sm:w-[580px] -translate-x-1/2 -translate-y-1/2 opacity-30"
            >
              <circle
                cx="300"
                cy="300"
                r="245"
                fill="none"
                stroke="#B08968"
                strokeWidth="1"
                strokeDasharray="6 12"
              />
              <circle
                cx="300"
                cy="300"
                r="195"
                fill="none"
                stroke="#8D6847"
                strokeWidth="1"
              />
            </motion.svg>

            <motion.svg
              viewBox="0 0 600 600"
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{
                duration: 62,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              className="absolute top-1/2 left-1/2 h-[290px] w-[290px] sm:h-[460px] sm:w-[460px] -translate-x-1/2 -translate-y-1/2 opacity-25"
            >
              <circle
                cx="300"
                cy="300"
                r="210"
                fill="none"
                stroke="#8D6847"
                strokeWidth="1"
                strokeDasharray="2 16"
              />
            </motion.svg>
          </div>

          {/* Unified Cinematic Entrance */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={
              isExiting
                ? { opacity: 0, y: -32, scale: 0.96 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-w-4xl flex-col items-center"
          >
            {/* Animated Vaybik Emblem + Calibration Progress Line */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex flex-col items-center gap-3"
            >
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-[#B08968]/40 bg-white shadow-[0_8px_24px_-8px_rgba(93,75,61,0.25)]">
                <Image
                  src="/images/logo.jpeg"
                  alt="Vaybik"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>

              <div className="flex w-48 items-center gap-2">
                <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-[#E4D7C8]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#8D6847] via-[#B08968] to-[#C8A882] transition-[width] duration-75"
                    style={{ width: `${loadProgress}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-[#7A6554] tabular-nums">
                  {loadProgress}%
                </span>
              </div>
            </motion.div>

            {/* Eyebrow Tag */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B08968]/35 bg-white/85 px-4 py-1.5 text-xs font-mono tracking-[0.24em] text-[#5D4B3D] uppercase backdrop-blur-md shadow-[0_6px_18px_-8px_rgba(93,75,61,0.25)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#8D6847]" />
              <span>{t.intro.eyebrow}</span>
            </motion.div>

            {/* Main Animated Display Headline */}
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#231A13] sm:text-6xl md:text-7xl lg:text-8xl">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block text-[#231A13]"
                >
                  {t.intro.welcomePrefix}
                </motion.span>
              </span>

              <span className="block overflow-hidden pt-1 pb-2">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.76,
                    delay: 0.32,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block bg-gradient-to-r from-[#5D4B3D] via-[#B08968] to-[#C8A882] bg-clip-text text-transparent"
                >
                  {t.intro.brandTitle}
                </motion.span>
              </span>
            </h1>

            {/* Subtle Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#5D4B3D] sm:mt-5 sm:text-lg"
            >
              {t.intro.subtitle}
            </motion.p>

            {/* Stylish Continue Button */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.56 }}
              className="relative mt-9 sm:mt-11"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#B08968]/45 animate-pulse-ring"
              />
              <motion.button
                type="button"
                onClick={handleEnterSite}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#8D6847]/60 bg-gradient-to-r from-[#8D6847] via-[#B08968] to-[#C8A882] px-9 py-4 text-sm font-semibold tracking-[0.16em] text-white uppercase shadow-[0_8px_28px_-6px_rgba(141,104,71,0.4)] transition-all duration-300 hover:shadow-[0_12px_34px_-4px_rgba(141,104,71,0.5)] sm:px-11 sm:py-4.5 sm:text-base cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative z-10">{t.intro.continueBtn}</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </motion.button>
            </motion.div>

            {/* Bottom Subtle Hints */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.72 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono tracking-[0.18em] text-[#7D6E73] uppercase"
            >
              <span>{t.intro.hints[0]}</span>
              <span className="h-1 w-1 rounded-full bg-[#8D6847]" />
              <span>{t.intro.hints[1]}</span>
              <span className="h-1 w-1 rounded-full bg-[#8D6847]" />
              <span>{t.intro.hints[2]}</span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
