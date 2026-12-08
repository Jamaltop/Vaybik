"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Grid3X3, Layers, Zap } from "lucide-react";
import { useState } from "react";
import { MemoryCardGame } from "@/components/games/memory-game";
import { ReactionSpeedGame } from "@/components/games/reaction-speed";
import { TicTacToeGame } from "@/components/games/tic-tac-toe";
import { SectionReveal } from "@/components/ui/section-reveal";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/shared/lib/cn";

type MiniGameId = "tictactoe" | "reaction" | "memory";

const GAME_TABS: {
  id: MiniGameId;
  Icon: typeof Grid3X3;
}[] = [
  {
    id: "tictactoe",
    Icon: Grid3X3,
  },
  {
    id: "reaction",
    Icon: Zap,
  },
  {
    id: "memory",
    Icon: Layers,
  },
];

export function MiniGamesSection() {
  const { t } = useLanguage();
  const [activeGame, setActiveGame] = useState<MiniGameId>("tictactoe");

  return (
    <section
      id="mini-games"
      className="relative scroll-mt-24 overflow-hidden bg-[#FAF7F2] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(176,137,104,0.16),transparent_60%)]"
      />
      <div className="container relative z-10">
        <SectionReveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-[#8D6847] uppercase">
                <span className="h-px w-8 bg-[#B08968]" />
                {t.miniGames.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#231A13] sm:text-5xl">
                {t.miniGames.headingMain}{" "}
                <span className="vaybik-text-gradient">
                  {t.miniGames.headingAccent}
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5D4B3D] sm:text-base">
                {t.miniGames.lead}
              </p>
            </div>
          </div>
        </SectionReveal>

        {/* Game Selector Tabs */}
        <SectionReveal className="mt-10" delay={0.08}>
          <div
            role="tablist"
            aria-label={t.miniGames.eyebrow}
            className="grid gap-3 sm:grid-cols-3"
          >
            {GAME_TABS.map(({ id, Icon }) => {
              const isSelected = activeGame === id;
              const { title, sub } = t.miniGames.tabs[id];
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGame(id)}
                  className={cn(
                    "relative flex items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer",
                    isSelected
                      ? "border-[#8D6847] bg-[#F2E9DE] shadow-[0_12px_32px_-12px_rgba(93,75,61,0.2)]"
                      : "border-[#B08968]/35 bg-white hover:border-[#8D6847]/65 hover:bg-[#F2E9DE]",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors",
                      isSelected
                        ? "border-[#8D6847] bg-[#B08968] text-white"
                        : "border-[#B08968]/40 bg-[#FAF7F2] text-[#8D6847]",
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[#231A13]">
                      {title}
                    </p>
                    <p className="font-mono text-[11px] text-[#7A6554]">
                      {sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </SectionReveal>

        {/* Active Game Stage */}
        <SectionReveal className="mt-6" delay={0.14}>
          <div className="relative overflow-hidden rounded-3xl border border-[#B08968]/35 bg-[#231A13] p-6 shadow-[0_22px_55px_-24px_rgba(35,26,19,0.45)] sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-28 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(176,137,104,0.22),transparent_70%)] md:bg-[#B08968]/15 md:blur-3xl"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGame}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="relative z-10"
              >
                {activeGame === "tictactoe" && <TicTacToeGame />}
                {activeGame === "reaction" && <ReactionSpeedGame />}
                {activeGame === "memory" && <MemoryCardGame />}
              </motion.div>
            </AnimatePresence>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
