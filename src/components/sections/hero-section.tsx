"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Clock, Coffee, Gamepad2, Users } from "lucide-react";
import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";
import { useLanguage } from "@/context/language-context";

export function HeroSection() {
  const { locale, t } = useLanguage();
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Decorative Ambient Orbs & Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-16 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,168,130,0.28)_0%,rgba(176,137,104,0.12)_48%,transparent_75%)] md:blur-3xl" />

        {/* Subtle Floating Geometric Rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 90,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full border border-dashed border-[#B08968]/25"
        />
        <motion.div
          animate={{ y: [-10, 12, -10], opacity: [0.35, 0.6, 0.35] }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute bottom-24 left-8 hidden h-3 w-3 rounded-full bg-[#B08968] shadow-[0_0_18px_#B08968] lg:block"
        />
      </div>

      <div className="container relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Content */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#B08968]/35 bg-white/85 px-4 py-2 text-xs font-mono tracking-[0.2em] text-[#5D4B3D] uppercase backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8A882] opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8D6847]" />
            </span>
            <span>{SITE_CONFIG.brand.openHours[locale]}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-display text-4xl leading-[1.04] font-extrabold tracking-tight text-[#231A13] sm:text-6xl xl:text-7xl"
          >
            {t.hero.headlineLine1}{" "}
            <span className="block text-[#231A13]">{t.hero.headlineLine2}</span>
            <span className="mt-1 inline-block bg-gradient-to-r from-[#5D4B3D] via-[#B08968] to-[#C8A882] bg-clip-text text-transparent">
              {t.hero.headlineAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#5D4B3D] sm:text-lg"
          >
            {t.hero.description}
          </motion.p>

          {/* Two Required CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection("about")}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#8D6847]/75 bg-gradient-to-r from-[#8D6847] via-[#B08968] to-[#C8A882] px-7 py-3.5 text-sm font-semibold tracking-wider text-white uppercase shadow-[0_8px_24px_-6px_rgba(141,104,71,0.38)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_12px_30px_-4px_rgba(141,104,71,0.48)] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="relative z-10">{t.hero.ctaExplore}</span>
              <ArrowDownRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("games")}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#B08968]/45 bg-white/90 px-7 py-3.5 text-sm font-semibold tracking-wider text-[#5D4B3D] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#8D6847] hover:bg-[#F2E9DE] hover:text-[#231A13] cursor-pointer"
            >
              <Gamepad2 className="h-4 w-4 text-[#8D6847] transition-transform duration-300 group-hover:rotate-12" />
              <span>{t.hero.ctaGames}</span>
            </button>
          </motion.div>

          {/* Compact Value Strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="mt-10 grid grid-cols-1 gap-3 border-t border-[#B08968]/25 pt-6 sm:grid-cols-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#B08968]/30 bg-white text-[#8D6847]">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#231A13]">
                  {t.hero.val1Title}
                </p>
                <p className="text-xs text-[#7A6554]">{t.hero.val1Sub}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#B08968]/30 bg-white text-[#8D6847]">
                <Coffee className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#231A13]">
                  {t.hero.val2Title}
                </p>
                <p className="text-xs text-[#7A6554]">{t.hero.val2Sub}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#B08968]/30 bg-white text-[#8D6847]">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#231A13]">
                  {t.hero.val3Title}
                </p>
                <p className="text-xs text-[#7A6554]">{t.hero.val3Sub}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Visual Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18 }}
          className="relative lg:col-span-5"
        >
          {/* Floating Main Showcase Card */}
          <div className="relative mx-auto max-w-lg">
            {/* Ambient halo behind frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#8D6847]/40 via-[#B08968]/25 to-transparent blur-2xl"
            />

            <div className="relative overflow-hidden rounded-3xl border border-[#B08968]/45 bg-[#231A13] p-2.5 shadow-[0_30px_80px_-20px_rgba(35,26,19,0.55)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src="/images/activity-playstation.jpg"
                  alt="Vaybik PlayStation room"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent" />

                {/* Top Overlay Pill */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/90 py-1 pr-3 pl-1 text-[11px] font-mono tracking-wider text-[#5D4B3D] uppercase backdrop-blur-md">
                    <Image
                      src={SITE_CONFIG.brand.logoUrl}
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                    <span>{t.hero.cardTag}</span>
                  </span>
                  <span className="rounded-full border border-white/30 bg-[#8D6847]/80 px-3 py-1 text-[11px] font-mono text-white backdrop-blur-md">
                    {t.hero.cardBadge}
                  </span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-[#B08968]/40 bg-[#231A13]/90 p-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display text-lg font-bold text-white">
                        {t.hero.cardTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-white/85">
                        {t.hero.cardSub}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToSection("games")}
                      className="shrink-0 rounded-xl border border-[#B08968]/60 bg-[#8D6847]/90 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B08968] cursor-pointer"
                    >
                      {t.hero.cardBtn}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Satellite Card Top-Right */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{
                duration: 5.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="vaybik-glass absolute -top-5 -right-3 hidden rounded-2xl px-4 py-3 shadow-2xl sm:block"
            >
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8D6847] uppercase">
                {t.hero.satTopEyebrow}
              </p>
              <div className="mt-1.5 flex items-end gap-1">
                {[
                  { id: "eq-1", h: 45, d: 1.2 },
                  { id: "eq-2", h: 85, d: 1.35 },
                  { id: "eq-3", h: 60, d: 1.5 },
                  { id: "eq-4", h: 95, d: 1.65 },
                  { id: "eq-5", h: 70, d: 1.8 },
                  { id: "eq-6", h: 50, d: 1.95 },
                  { id: "eq-7", h: 80, d: 2.1 },
                ].map((bar) => (
                  <motion.span
                    key={bar.id}
                    animate={{ scaleY: [0.5, 1, 0.6] }}
                    transition={{
                      duration: bar.d,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                    style={{ height: `${Math.round(bar.h * 0.22)}px` }}
                    className="w-1 origin-bottom rounded-full bg-gradient-to-t from-[#8D6847] to-[#DCC4AA]"
                  />
                ))}
                <span className="ml-2 text-xs font-medium text-[#231A13]">
                  {t.hero.satTopValue}
                </span>
              </div>
            </motion.div>

            {/* Floating Satellite Card Bottom-Left */}
            <motion.div
              animate={{ y: [6, -6, 6] }}
              transition={{
                duration: 6.2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="vaybik-glass absolute -bottom-5 -left-5 hidden rounded-2xl px-4 py-3 shadow-2xl sm:block"
            >
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#7A6554] uppercase">
                {t.hero.satBottomEyebrow}
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#231A13]">
                {t.hero.satBottomValue}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
