"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Dices, Gamepad2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ActivityArtwork } from "@/components/sections/activity-artwork";
import { SectionReveal } from "@/components/ui/section-reveal";
import { ACTIVITIES } from "@/config/site";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/shared/lib/cn";
import type { ActivityCategory, ActivityItem } from "@/types/vaybik";

const CATEGORY_IDS: ActivityCategory[] = ["all", "playstation", "company"];

export function ActivitiesSection({
  activityImages,
}: {
  activityImages: Record<string, string>;
}) {
  const { locale, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ActivityCategory>("all");
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(
    null,
  );

  const filteredActivities =
    activeCategory === "all"
      ? ACTIVITIES
      : ACTIVITIES.filter((item) => item.category === activeCategory);

  const jumpToSection = (id: string) => {
    setSelectedActivity(null);
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!selectedActivity) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedActivity(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedActivity]);

  return (
    <section id="games" className="relative py-20 sm:py-28">
      <div className="container">
        {/* Section Heading & Filters */}
        <SectionReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-[#8D6847] uppercase">
                <span className="h-px w-8 bg-[#B08968]" />
                {t.activities.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#231A13] sm:text-5xl">
                {t.activities.headingMain}{" "}
                <span className="vaybik-text-gradient">
                  {t.activities.headingAccent}
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5D4B3D] sm:text-base">
                {t.activities.lead}
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label={t.activities.eyebrow}
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#B08968]/30 bg-white/90 p-1.5"
            >
              {CATEGORY_IDS.map((id) => {
                const isSelected = activeCategory === id;
                const label = t.activities.filters[id];
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(id)}
                    className={cn(
                      "relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm cursor-pointer",
                      isSelected
                        ? "text-white"
                        : "text-[#7A6554] hover:text-[#231A13]",
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activity-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl border border-[#8D6847]/45 bg-[#B08968] shadow-[0_4px_12px_-4px_rgba(141,104,71,0.4)]"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        {/* Activities Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredActivities.map((activity, idx) => {
              const Icon =
                activity.category === "playstation" ? Gamepad2 : Dices;
              const isStandardPlayStation = activity.id === "ps-standard";
              const image =
                activityImages[activity.id] ?? activity.defaultImage;
              return (
                <motion.article
                  key={activity.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  className="group vaybik-card relative overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8D6847]/70 hover:shadow-[0_24px_50px_-20px_rgba(141,104,71,0.3)]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedActivity(activity)}
                    aria-label={`${t.activities.zoomHint}: ${activity.title[locale]}`}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08968] cursor-pointer"
                  >
                    {/* Visual Header */}
                    <div className="relative aspect-[4/3] overflow-hidden border-b border-[#B08968]/25 bg-[#231A13]">
                      {isStandardPlayStation ? (
                        <div className="absolute inset-0 flex">
                          {["psfoto1.jpeg", "psfoto2.jpeg"].map((photo) => (
                            <div
                              key={photo}
                              className="relative h-full w-1/2 border-r border-[#B08968]/40 last:border-r-0"
                            >
                              <Image
                                src={`/images/${photo}`}
                                alt={`${activity.title[locale]} ${photo === "psfoto1.jpeg" ? "1" : "2"}`}
                                fill
                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 12.5vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                            </div>
                          ))}
                        </div>
                      ) : image ? (
                        <Image
                          src={image}
                          alt={activity.title[locale]}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <ActivityArtwork variant="multiplayer" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0C] via-transparent to-[#080808]/30" />

                      {/* Top Badge & Icon */}
                      <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between">
                        <span className="rounded-full border border-[#B08968]/55 bg-[#080808]/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#F4EEF0] uppercase backdrop-blur-md">
                          {activity.badge[locale]}
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#B08968]/50 bg-[#111111]/85 text-[#C8A882] backdrop-blur-md transition-colors group-hover:bg-[#8D6847] group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>

                      {/* Players chip */}
                      <div className="absolute bottom-3 left-3.5">
                        <span className="rounded-md bg-[#080808]/80 px-2 py-0.5 font-mono text-[10px] text-[#C9B9BF] backdrop-blur-sm">
                          {activity.players[locale]}
                        </span>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#231A13] transition-colors group-hover:text-[#8D6847]">
                            {activity.title[locale]}
                          </h3>
                          {activity.id === "monopoly" && (
                            <p className="mt-0.5 text-[10px] leading-tight font-medium text-[#8D6847]">
                              {locale === "ru"
                                ? "Есть 3 вида Монополии"
                                : locale === "az"
                                  ? "3 növ Monopoliya var"
                                  : "3 versions available"}
                            </p>
                          )}
                        </div>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#8D6847] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B08968]" />
                      </div>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-[#5D4B3D] sm:text-sm">
                        {activity.description[locale]}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[#B08968]/20">
                        {activity.highlights[locale].slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#B08968]/30 bg-[#F2E9DE] px-2.5 py-0.5 text-[10px] font-medium text-[#5D4B3D]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="mt-8 flex justify-center">
          <a
            href="#mini-games"
            className="inline-flex items-center gap-2 rounded-full border border-[#B08968]/50 bg-white px-6 py-3 text-xs font-semibold tracking-wider text-[#5D4B3D] uppercase transition-colors hover:bg-[#F2E9DE]"
          >
            {t.activities.playOnlineBtn}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Interactive Activity Spotlight Modal */}
      {selectedActivity &&
        createPortal(
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedActivity(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#080808]/95 p-0 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedActivity.title[locale]}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-dvh w-full max-w-none overflow-hidden bg-[#080808]"
            >
              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                aria-label="Close activity details"
                className="absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-black/55 text-white transition-colors hover:bg-black/80 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute inset-0">
                {selectedActivity.id === "ps-standard" ? (
                  <div className="absolute inset-0 flex">
                    {["psfoto1.jpeg", "psfoto2.jpeg"].map((photo) => (
                      <div
                        key={photo}
                        className="relative h-full w-1/2 border-r border-white/20 last:border-r-0"
                      >
                        <Image
                          src={`/images/${photo}`}
                          alt={`${selectedActivity.title[locale]} ${photo === "psfoto1.jpeg" ? "1" : "2"}`}
                          fill
                          sizes="50vw"
                          className="object-contain"
                        />
                      </div>
                    ))}
                  </div>
                ) : (activityImages[selectedActivity.id] ??
                  selectedActivity.defaultImage) ? (
                  <Image
                    src={
                      activityImages[selectedActivity.id] ??
                      selectedActivity.defaultImage ??
                      ""
                    }
                    alt={selectedActivity.title[locale]}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <ActivityArtwork variant="multiplayer" />
                  </div>
                )}
              </div>

              <div className="absolute inset-x-0 bottom-0 z-10 max-h-[52dvh] overflow-y-auto bg-gradient-to-t from-black via-black/80 to-transparent px-5 pt-20 pb-6 sm:px-8 sm:pb-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/25 bg-black/45 px-3 py-1 font-mono text-[11px] text-white uppercase">
                    {selectedActivity.badge[locale]}
                  </span>
                  <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1 font-mono text-[11px] text-white/85">
                    {selectedActivity.players[locale]}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-extrabold text-white sm:text-3xl">
                  {selectedActivity.title[locale]}
                </h3>
                {selectedActivity.id === "monopoly" && (
                  <p className="mt-1 text-xs font-medium text-white/70">
                    {locale === "ru"
                      ? "Есть 3 вида Монополии"
                      : locale === "az"
                        ? "3 növ Monopoliya var"
                        : "3 versions available"}
                  </p>
                )}
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/85 sm:text-base">
                  {selectedActivity.description[locale]}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedActivity.highlights[locale].map((h) => (
                    <span
                      key={h}
                      className="rounded-lg border border-white/20 bg-black/45 px-3 py-1.5 text-xs font-medium text-white"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="pointer-events-auto mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => jumpToSection("contact")}
                    className="rounded-full bg-[#B08968] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase shadow-[0_8px_24px_-6px_rgba(141,104,71,0.38)] transition-transform hover:scale-[1.02] cursor-pointer"
                  >
                    {t.activities.reserveBtn}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>,
          document.body,
        )}
    </section>
  );
}
