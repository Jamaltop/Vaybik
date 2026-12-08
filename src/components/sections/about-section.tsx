"use client";

import {
  CheckCircle2,
  Flame,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import Image from "next/image";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { SectionReveal } from "@/components/ui/section-reveal";
import { ABOUT_STATS } from "@/config/site";
import { useLanguage } from "@/context/language-context";

const PILLAR_ICONS = [Timer, Sparkles, Flame, ShieldCheck];

export function AboutSection() {
  const { locale, t } = useLanguage();
  const statsCopy = t.about.stats as Record<
    string,
    { label: string; detail: string }
  >;
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="container">
        {/* Section Header */}
        <SectionReveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-[#8D6847] uppercase">
                <span className="h-px w-8 bg-[#B08968]" />
                {t.about.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#231A13] sm:text-5xl">
                {t.about.headingMain}{" "}
                <span className="vaybik-text-gradient">
                  {t.about.headingAccent}
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#5D4B3D] sm:text-base">
              {t.about.lead}
            </p>
          </div>
        </SectionReveal>

        {/* Main Story Split */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Image */}
          <SectionReveal className="lg:col-span-6" delay={0.08}>
            <div className="group relative overflow-hidden rounded-3xl border border-[#B08968]/35 bg-white p-2.5 shadow-[0_24px_60px_-20px_rgba(93,75,61,0.2)]">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl">
                <Image
                  src="/images/about-vaybik.jpg"
                  alt="Inside Vaybik anti-cafe featuring curved dark burgundy velvet booths and architectural lighting"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-[#080808]/20" />

                <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.2em] text-[#C8A882] uppercase">
                      {t.about.imgEyebrow}
                    </p>
                    <p className="font-display text-lg font-bold text-white">
                      {t.about.imgTitle}
                    </p>
                  </div>
                  <span className="rounded-full border border-[#B08968]/60 bg-[#080808]/80 px-3.5 py-1.5 text-xs font-medium text-[#F4EEF0] backdrop-blur-md">
                    {t.about.imgPill}
                  </span>
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Copy + Pillars */}
          <SectionReveal className="space-y-6 lg:col-span-6" delay={0.14}>
            <div className="vaybik-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-[#231A13] sm:text-2xl">
                {t.about.cardTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5D4B3D] sm:text-base">
                {t.about.cardBody}
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {t.about.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-[#5D4B3D]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8D6847]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4 Why Choose Vaybik Pillars */}
            <div className="grid gap-4 sm:grid-cols-2">
              {t.about.pillars.map((pillar, index) => {
                const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="group rounded-2xl border border-[#B08968]/25 bg-white/90 p-5 transition-all duration-300 hover:border-[#8D6847]/65 hover:bg-[#F2E9DE] hover:shadow-[0_12px_32px_-14px_rgba(141,104,71,0.22)]"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#B08968]/30 bg-[#F2E9DE] text-[#8D6847] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h4 className="font-display text-base font-bold text-[#231A13]">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#7A6554]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </SectionReveal>
        </div>

        {/* Animated Statistics Grid */}
        <SectionReveal className="mt-14" delay={0.18}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.id}
                className="group relative overflow-hidden rounded-2xl border border-[#B08968]/30 bg-gradient-to-b from-white to-[#F2E9DE] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8D6847]/65 hover:shadow-[0_16px_40px_-16px_rgba(141,104,71,0.25)]"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 h-20 w-20 translate-x-6 -translate-y-6 rounded-full bg-[#C8A882]/30 blur-xl transition-opacity group-hover:opacity-100"
                />
                <p className="font-display text-3xl font-extrabold text-[#231A13] sm:text-4xl">
                  {typeof stat.value === "number" ? (
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  ) : (
                    stat.value[locale]
                  )}
                </p>
                <p className="mt-2 font-mono text-xs font-semibold tracking-[0.16em] text-[#8D6847] uppercase">
                  {statsCopy[stat.id]?.label}
                </p>
                <p className="mt-1.5 text-xs text-[#7A6554]">
                  {statsCopy[stat.id]?.detail}
                </p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
