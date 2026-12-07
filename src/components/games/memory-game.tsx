"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Coffee,
  Crown,
  Flame,
  Gamepad2,
  Gem,
  RotateCcw,
  Sparkles,
  Swords,
  Trophy,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { GamesService } from "@/services/games-service";
import { cn } from "@/shared/lib/cn";
import type { MemoryBestScore } from "@/types/vaybik";

interface CardItem {
  uid: number;
  pairId: string;
  label: string;
  matched: boolean;
}

const CARD_DEFS = [
  { pairId: "gamepad", label: "Console", Icon: Gamepad2 },
  { pairId: "crown", label: "Chess King", Icon: Crown },
  { pairId: "flame", label: "Night Vibe", Icon: Flame },
  { pairId: "trophy", label: "Champion", Icon: Trophy },
  { pairId: "coffee", label: "Craft Brew", Icon: Coffee },
  { pairId: "swords", label: "Duel", Icon: Swords },
  { pairId: "sparkles", label: "Vaybik", Icon: Sparkles },
  { pairId: "gem", label: "VIP", Icon: Gem },
] as const;

function createShuffledDeck(): CardItem[] {
  const doubled = [...CARD_DEFS, ...CARD_DEFS].map((def, idx) => ({
    uid: idx,
    pairId: def.pairId,
    label: def.label,
    matched: false,
  }));

  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function MemoryCardGame() {
  const [cards, setCards] = useState<CardItem[]>(() => createShuffledDeck());
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [won, setWon] = useState(false);
  const [bestScore, setBestScore] = useState<MemoryBestScore | null>(null);

  useEffect(() => {
    setBestScore(GamesService.getMemoryBest());
  }, []);

  // Live timer once first card is flipped
  useEffect(() => {
    if (!started || won) return;
    const interval = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [started, won]);

  const restartGame = useCallback(() => {
    setCards(createShuffledDeck());
    setFlippedIndices([]);
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setIsLocked(false);
    setWon(false);
  }, []);

  const matchedCount = cards.filter((c) => c.matched).length / 2;

  const handleCardClick = (index: number) => {
    if (isLocked || won) return;
    if (flippedIndices.includes(index) || cards[index].matched) return;

    if (!started) {
      setStarted(true);
    }

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [firstIdx, secondIdx] = nextFlipped;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];

      if (firstCard.pairId === secondCard.pairId) {
        const updatedCards = cards.map((card, i) =>
          i === firstIdx || i === secondIdx ? { ...card, matched: true } : card,
        );
        setCards(updatedCards);
        setFlippedIndices([]);

        const allMatched = updatedCards.every((c) => c.matched);
        if (allMatched) {
          setWon(true);
          const candidate: MemoryBestScore = {
            moves: nextMoves,
            seconds,
          };
          const isNewBest =
            !bestScore ||
            candidate.moves < bestScore.moves ||
            (candidate.moves === bestScore.moves &&
              candidate.seconds < bestScore.seconds);

          if (isNewBest) {
            setBestScore(candidate);
            GamesService.saveMemoryBest(candidate);
            toast.success(
              `Memory cleared in ${nextMoves} moves (${formatClock(seconds)}) — New Best!`,
            );
          } else {
            toast.success(`Victory! Cleared in ${nextMoves} moves.`);
          }
        }
      } else {
        setIsLocked(true);
        window.setTimeout(() => {
          setFlippedIndices([]);
          setIsLocked(false);
        }, 720);
      }
    }
  };

  return (
    <div className="grid items-center gap-8 lg:grid-cols-12">
      {/* Left Info & Stats */}
      <div className="space-y-6 lg:col-span-5">
        <div>
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#C8A882] uppercase">
            Pattern Mastery
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            Memory Card Game
          </h3>
          <p className="mt-2 text-sm text-[#A5989D]">
            Flip cards to uncover matching Vaybik emblems in as few moves and
            seconds as possible.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-[#B08968]/30 bg-[#0D0A0B] p-3.5 text-center">
            <p className="font-mono text-[10px] tracking-wider text-[#A5989D] uppercase">
              Moves
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
              {moves}
            </p>
          </div>

          <div className="rounded-2xl border border-[#B08968]/30 bg-[#0D0A0B] p-3.5 text-center">
            <p className="font-mono text-[10px] tracking-wider text-[#C8A882] uppercase">
              Time
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
              {formatClock(seconds)}
            </p>
          </div>

          <div className="rounded-2xl border border-[#B08968]/30 bg-[#0D0A0B] p-3.5 text-center">
            <p className="font-mono text-[10px] tracking-wider text-[#A5989D] uppercase">
              Pairs
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#F4EEF0] tabular-nums">
              {matchedCount}/8
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#B08968]/25 bg-[#0D0A0B] p-4">
          <p className="font-mono text-[10px] tracking-wider text-[#A5989D] uppercase">
            Best Record
          </p>
          <p className="mt-1.5 text-sm font-medium text-[#F4EEF0]">
            {bestScore
              ? `${bestScore.moves} moves in ${formatClock(bestScore.seconds)}`
              : "No completed run yet — set the first record!"}
          </p>
        </div>

        <button
          type="button"
          onClick={restartGame}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5D4B3D] to-[#8D6847] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase shadow-[0_0_24px_-6px_rgba(141,104,71,0.5)] transition-transform hover:scale-[1.03] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Shuffle New Deck</span>
        </button>
      </div>

      {/* Right 4x4 Interactive Card Grid */}
      <div className="relative flex justify-center lg:col-span-7">
        <div className="relative w-full max-w-[430px] rounded-3xl border border-[#B08968]/40 bg-[#0B090A] p-3.5 shadow-[0_24px_60px_-20px_rgba(93,75,61,0.45)] sm:p-5">
          <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
            {cards.map((card, index) => {
              const isFaceUp = card.matched || flippedIndices.includes(index);
              const def = CARD_DEFS.find((d) => d.pairId === card.pairId);
              const Icon = def ? def.Icon : Sparkles;

              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleCardClick(index)}
                  disabled={card.matched || isLocked}
                  aria-label={
                    isFaceUp ? `${card.label} card` : `Hidden card ${index + 1}`
                  }
                  className="perspective-1000 aspect-square w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08968] rounded-2xl"
                >
                  <div
                    className={cn(
                      "preserve-3d relative h-full w-full transition-transform duration-500",
                      isFaceUp && "rotate-y-180",
                    )}
                  >
                    {/* Card Back */}
                    <div className="backface-hidden absolute inset-0 flex items-center justify-center rounded-2xl border border-[#B08968]/45 bg-gradient-to-br from-[#30241A] via-[#231A13] to-[#382A1E] shadow-inner transition-colors hover:border-[#B08968]/80">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#B08968]/50 bg-[#080808]/80 font-display text-xs font-bold text-[#C8A882]">
                        V
                      </div>
                    </div>

                    {/* Card Front */}
                    <div
                      className={cn(
                        "backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-2xl border p-2",
                        card.matched
                          ? "border-[#B08968] bg-gradient-to-br from-[#5D4B3D] to-[#8D6847]/75 shadow-[0_0_24px_-6px_rgba(141,104,71,0.55)]"
                          : "border-[#8D6847]/70 bg-[#30241A]",
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-6 w-6 sm:h-7 sm:w-7",
                          card.matched ? "text-white" : "text-[#F4EEF0]",
                        )}
                      />
                      <span className="hidden text-[9px] font-mono tracking-wider text-[#E6D6DC] uppercase sm:block">
                        {card.label}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Victory Overlay */}
          <AnimatePresence>
            {won && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-3xl bg-[#231A13]/95 p-6 text-center backdrop-blur-md"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#B08968] bg-gradient-to-br from-[#5D4B3D] to-[#8D6847] text-white shadow-[0_0_32px_rgba(141,104,71,0.55)]">
                  <Trophy className="h-8 w-8" />
                </div>
                <h4 className="font-display text-3xl font-extrabold text-white">
                  Deck Conquered!
                </h4>
                <p className="mt-2 text-sm text-[#D8C7CD]">
                  All 8 pairs matched in{" "}
                  <strong className="text-white">{moves} moves</strong> and{" "}
                  <strong className="text-white">{formatClock(seconds)}</strong>
                  .
                </p>

                <button
                  type="button"
                  onClick={restartGame}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5D4B3D] to-[#8D6847] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-[0_0_28px_-4px_rgba(141,104,71,0.55)] transition-transform hover:scale-105 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Play Again</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
