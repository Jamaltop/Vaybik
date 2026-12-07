"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Gamepad2, Menu, RotateCcw, X } from "lucide-react";
import { useEffect, useState } from "react";
import { VaybikLogo } from "@/components/ui/vaybik-logo";
import { SITE_CONFIG } from "@/config/site";
import { LOCALES } from "@/config/translations";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/shared/lib/cn";

interface HeaderProps {
  onReplayIntro?: () => void;
}

export default function Header({ onReplayIntro }: HeaderProps) {
  const { locale, setLocale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy for active navbar highlight
  useEffect(() => {
    const sectionIds = SITE_CONFIG.navLinks.map((link) =>
      link.href.replace("#", ""),
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setMobileOpen(false);
      const target = document.getElementById(href.slice(1));
      if (target) {
        setActiveSection(href);
        const top = target.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-[#B08968]/25 bg-[#FAF7F2]/95 py-3 backdrop-blur-xl shadow-[0_12px_36px_-18px_rgba(93,75,61,0.18)]"
          : "border-b border-transparent bg-gradient-to-b from-[#FAF7F2]/95 to-transparent py-4",
      )}
    >
      <div className="container flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            setActiveSection("#home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="Vaybik Home"
          className="group focus-visible:outline-none cursor-pointer"
        >
          <VaybikLogo className="transition-transform duration-300 group-hover:scale-[1.03]" />
        </button>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-[#B08968]/25 bg-white/85 p-1.5 backdrop-blur-md lg:flex"
        >
          {SITE_CONFIG.navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "text-[#231A13]"
                    : "text-[#7A6554] hover:text-[#231A13]",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[#B08968]/35 bg-[#F2E9DE]"
                  />
                )}
                <span className="relative z-10">{link.label[locale]}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <fieldset className="flex items-center rounded-full border border-[#B08968]/30 bg-white/80 p-1">
            <legend className="sr-only">Language</legend>
            {LOCALES.map((item) => (
              <button
                key={item.code}
                type="button"
                aria-pressed={locale === item.code}
                onClick={() => setLocale(item.code)}
                className={cn(
                  "rounded-full px-2 py-1 text-[10px] font-semibold transition-colors",
                  locale === item.code
                    ? "bg-[#B08968] text-white"
                    : "text-[#7A6554] hover:text-[#231A13]",
                )}
              >
                {item.label}
              </button>
            ))}
          </fieldset>
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              title={t.nav.replayIntroTitle}
              aria-label={t.nav.replayIntroTitle}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#B08968]/35 bg-white text-[#7A6554] transition-all hover:border-[#8D6847] hover:bg-[#F2E9DE] hover:text-[#231A13] sm:inline-flex cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              const target = document.getElementById("games");
              if (target) {
                const top =
                  target.getBoundingClientRect().top + window.scrollY - 76;
                window.scrollTo({ top, behavior: "smooth" });
              }
            }}
            className="hidden items-center gap-2 rounded-full border border-[#8D6847]/50 bg-[#B08968] px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase shadow-[0_8px_24px_-6px_rgba(141,104,71,0.32)] transition-all hover:scale-[1.03] hover:bg-[#8D6847] sm:inline-flex cursor-pointer"
          >
            <Gamepad2 className="h-3.5 w-3.5" />
            <span>{t.nav.playHere}</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B08968]/40 bg-white text-[#5D4B3D] transition-colors hover:border-[#8D6847] hover:bg-[#F2E9DE] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#B08968]/30 bg-[#FAF7F2]/98 backdrop-blur-2xl lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="container flex flex-col gap-1.5 py-5"
            >
              {SITE_CONFIG.navLinks.map((link, idx) => {
                const isActive = activeSection === link.href;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all",
                      isActive
                        ? "border border-[#B08968]/50 bg-[#F2E9DE] text-[#231A13]"
                        : "text-[#7A6554] hover:bg-[#F2E9DE] hover:text-[#231A13]",
                    )}
                  >
                    <span>{link.label[locale]}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8D6847]" />
                  </motion.a>
                );
              })}

              <div className="mt-3 grid grid-cols-2 gap-2.5 pt-3 border-t border-[#B08968]/25">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    const target = document.getElementById("games");
                    if (target) {
                      const top =
                        target.getBoundingClientRect().top +
                        window.scrollY -
                        76;
                      window.scrollTo({ top, behavior: "smooth" });
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B08968] px-4 py-3 text-xs font-semibold tracking-wider text-white uppercase cursor-pointer"
                >
                  <Gamepad2 className="h-4 w-4" />
                  <span>{t.nav.playGames}</span>
                </button>
                {onReplayIntro && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onReplayIntro();
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#B08968]/45 bg-white px-4 py-3 text-xs font-semibold tracking-wider text-[#5D4B3D] uppercase cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>{t.nav.introBtn}</span>
                  </button>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
