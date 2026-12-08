"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SectionReveal } from "@/components/ui/section-reveal";
import { GALLERY_ITEMS } from "@/config/site";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/shared/lib/cn";
import type { GalleryCategory } from "@/types/vaybik";

const GALLERY_CATEGORIES: GalleryCategory[] = [
  "all",
  "playstation",
  "tabletop",
  "lounge",
];

export function GallerySection() {
  const { locale, t } = useLanguage();
  const [filter, setFilter] = useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIndex !== null ? (visibleItems[lightboxIndex] ?? null) : null;

  return (
    <section id="gallery" className="relative py-20 sm:py-28">
      <div className="container">
        <SectionReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-[#8D6847] uppercase">
                <span className="h-px w-8 bg-[#B08968]" />
                {t.gallery.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#231A13] sm:text-5xl">
                {t.gallery.headingMain}{" "}
                <span className="vaybik-text-gradient">
                  {t.gallery.headingAccent}
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5D4B3D] sm:text-base">
                {t.gallery.lead}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={t.gallery.eyebrow}
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#B08968]/30 bg-white/90 p-1.5"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const active = filter === category;
                const label =
                  category === "all"
                    ? t.gallery.filters.all
                    : t.gallery.filters[category];
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setFilter(category);
                      setLightboxIndex(null);
                    }}
                    className={cn(
                      "relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm cursor-pointer",
                      active
                        ? "text-white"
                        : "text-[#7A6554] hover:text-[#231A13]",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl border border-[#8D6847]/45 bg-[#B08968]"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        {/* Responsive Editorial Bento Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border border-[#B08968]/30 bg-[#231A13] transition-all duration-300 hover:border-[#B08968]/75 hover:shadow-[0_24px_60px_-20px_rgba(141,104,71,0.35)]",
                  item.aspect === "wide" && filter === "all"
                    ? "sm:col-span-2 lg:col-span-2 aspect-[16/9]"
                    : "aspect-[4/3]",
                )}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open gallery image: ${item.title[locale]}`}
                  className="relative block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08968] cursor-pointer"
                >
                  {item.id === "gal-ps-standard" ? (
                    <div className="absolute inset-0 flex">
                      {["psfoto1.jpeg", "psfoto2.jpeg"].map(
                        (photo, photoIndex) => (
                          <div
                            key={photo}
                            className="relative h-full w-1/2 border-r border-[#B08968]/40 last:border-r-0"
                          >
                            <Image
                              src={`/images/${photo}`}
                              alt={`${item.title[locale]} ${photoIndex + 1}`}
                              fill
                              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 22.5vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                        ),
                      )}
                    </div>
                  ) : (
                    <Image
                      src={item.image}
                      alt={item.title[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}

                  {/* Cinematic Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                  {/* Top Zone Tag & Expand Icon */}
                  <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                    <span className="rounded-full border border-[#B08968]/55 bg-[#080808]/80 px-3 py-1 font-mono text-[10px] tracking-widest text-[#F4EEF0] uppercase backdrop-blur-md">
                      {item.zone[locale]}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B08968]/50 bg-[#080808]/80 text-white opacity-80 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#8D6847] group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Bottom Caption */}
                  <figcaption className="absolute right-5 bottom-5 left-5">
                    <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                      {item.title[locale]}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#C4B4BA] sm:text-sm">
                      {item.description[locale]}
                    </p>
                  </figcaption>
                </button>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto &&
          lightboxIndex !== null &&
          createPortal(
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              role="dialog"
              aria-modal="true"
              aria-label={`Gallery preview: ${activePhoto.title[locale]}`}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080808]/92 p-4 backdrop-blur-xl sm:p-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28 }}
                onClick={(e) => e.stopPropagation()}
                className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#B08968]/50 bg-[#231A13] shadow-[0_32px_90px_-10px_rgba(35,26,19,0.65)]"
              >
                {/* Top Controls */}
                <div className="flex items-center justify-between border-b border-[#B08968]/25 px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-[#B08968]/55 bg-[#5D4B3D]/70 px-3 py-1 font-mono text-[11px] text-[#F4EEF0] uppercase">
                      {activePhoto.zone[locale]}
                    </span>
                    <span className="font-mono text-xs text-[#A5989D]">
                      {lightboxIndex + 1} / {visibleItems.length}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close lightbox"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#B08968]/50 bg-[#30241A] text-white transition-colors hover:bg-[#8D6847] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Image Viewport */}
                <div className="relative aspect-[16/10] w-full bg-[#080808]">
                  {activePhoto.id === "gal-ps-standard" ? (
                    <div className="absolute inset-0 flex">
                      {["psfoto1.jpeg", "psfoto2.jpeg"].map(
                        (photo, photoIndex) => (
                          <div
                            key={photo}
                            className="relative h-full w-1/2 border-r border-white/20 last:border-r-0"
                          >
                            <Image
                              src={`/images/${photo}`}
                              alt={`${activePhoto.title[locale]} ${photoIndex + 1}`}
                              fill
                              sizes="45vw"
                              className="object-contain"
                            />
                          </div>
                        ),
                      )}
                    </div>
                  ) : (
                    <Image
                      src={activePhoto.image}
                      alt={activePhoto.title[locale]}
                      fill
                      sizes="90vw"
                      className="object-contain"
                    />
                  )}

                  {/* Prev / Next Navigation Buttons */}
                  {visibleItems.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={showPrev}
                        aria-label="Previous image"
                        className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#B08968]/55 bg-[#080808]/80 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-[#8D6847] cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={showNext}
                        aria-label="Next image"
                        className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#B08968]/55 bg-[#080808]/80 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-[#8D6847] cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Caption Footer */}
                <div className="border-t border-[#B08968]/25 bg-[#231A13] px-6 py-4">
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    {activePhoto.title[locale]}
                  </h3>
                  <p className="mt-1 text-sm text-[#B6A7AD]">
                    {activePhoto.description[locale]}
                  </p>
                </div>
              </motion.div>
            </motion.div>,
            document.body,
          )}
      </AnimatePresence>
    </section>
  );
}
