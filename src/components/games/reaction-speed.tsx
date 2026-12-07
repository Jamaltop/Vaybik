"use client";

import { motion } from "framer-motion";
import { Award, RotateCcw, Trash2, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { GamesService } from "@/services/games-service";
import { cn } from "@/shared/lib/cn";

type TestPhase = "idle" | "waiting" | "ready" | "early" | "result";

function getReflexRank(ms: number): string {
  if (ms < 190) return "Elite Predator";
  if (ms < 245) return "Quick Reflex";
  if (ms < 320) return "Sharp Focus";
  return "Warming Up";
}

export function ReactionSpeedGame() {
  const [phase, setPhase] = useState<TestPhase>("idle");
  const [reactionMs, setReactionMs] = useState<number | null>(null);
  const [bestMs, setBestMs] = useState<number | null>(null);
  const [history, setHistory] = useState<{ id: number; ms: number }[]>([]);

  const timeoutRef = useRef<number | null>(null);
  const signalStartRef = useRef<number>(0);
  const attemptSeqRef = useRef<number>(0);

  useEffect(() => {
    setBestMs(GamesService.getReactionBest());
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const clearPendingTimer = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const startRound = () => {
    clearPendingTimer();
    setPhase("waiting");
    setReactionMs(null);

    const randomDelay = 1400 + Math.floor(Math.random() * 2800);
    timeoutRef.current = window.setTimeout(() => {
      signalStartRef.current = performance.now();
      setPhase("ready");
    }, randomDelay);
  };

  const handlePadTrigger = () => {
    if (phase === "idle" || phase === "early" || phase === "result") {
      startRound();
      return;
    }

    if (phase === "waiting") {
      clearPendingTimer();
      setPhase("early");
      toast.error("Too early! Wait for the crimson flash.");
      return;
    }

    if (phase === "ready") {
      const elapsed = Math.max(
        1,
        Math.round(performance.now() - signalStartRef.current),
      );
      attemptSeqRef.current += 1;
      const attemptId = attemptSeqRef.current;
      setReactionMs(elapsed);
      setPhase("result");
      setHistory((prev) =>
        [{ id: attemptId, ms: elapsed }, ...prev].slice(0, 5),
      );

      if (bestMs === null || elapsed < bestMs) {
        setBestMs(elapsed);
        GamesService.saveReactionBest(elapsed);
        toast.success(`New Personal Best: ${elapsed} ms!`);
      }
    }
  };

  const resetBest = () => {
    GamesService.clearReactionBest();
    setBestMs(null);
    setHistory([]);
    setReactionMs(null);
    clearPendingTimer();
    setPhase("idle");
    toast("Best reaction score cleared.");
  };

  const avgMs =
    history.length > 0
      ? Math.round(
          history.reduce((sum, item) => sum + item.ms, 0) / history.length,
        )
      : null;

  return (
    <div className="grid items-center gap-8 lg:grid-cols-12">
      {/* Left Info & Telemetry */}
      <div className="space-y-6 lg:col-span-5">
        <div>
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#C8A882] uppercase">
            Reflex Calibration
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            Reaction Speed Test
          </h3>
          <p className="mt-2 text-sm text-[#A5989D]">
            Click the arena to start, hold steady through the dark phase, and
            strike the instant the panel flashes bright crimson.
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#B08968]/35 bg-[#0D0A0B] p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-[#C8A882] uppercase">
              <Award className="h-3.5 w-3.5" />
              <span>Personal Best</span>
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold text-white tabular-nums">
              {bestMs !== null ? `${bestMs} ms` : "—"}
            </p>
          </div>

          <div className="rounded-2xl border border-[#B08968]/25 bg-[#0D0A0B] p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-[#A5989D] uppercase">
              <Zap className="h-3.5 w-3.5" />
              <span>5-Try Avg</span>
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold text-[#E6D6DC] tabular-nums">
              {avgMs !== null ? `${avgMs} ms` : "—"}
            </p>
          </div>
        </div>

        {/* Recent Attempts */}
        <div className="rounded-2xl border border-[#B08968]/25 bg-[#0D0A0B] p-4">
          <p className="font-mono text-[10px] tracking-wider text-[#A5989D] uppercase">
            Recent Attempts
          </p>
          {history.length === 0 ? (
            <p className="mt-2 text-xs text-[#B6A7AD]">
              Complete a reaction round to log your milliseconds here.
            </p>
          ) : (
            <div className="mt-2.5 flex flex-wrap gap-2">
              {history.map((item) => (
                <span
                  key={item.id}
                  className={cn(
                    "rounded-lg border px-2.5 py-1 font-mono text-xs tabular-nums",
                    item.ms === bestMs
                      ? "border-[#B08968] bg-[#5D4B3D]/70 text-white"
                      : "border-[#B08968]/30 bg-[#30241A] text-[#D8C7CD]",
                  )}
                >
                  {item.ms} ms
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={startRound}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5D4B3D] to-[#8D6847] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase shadow-[0_0_24px_-6px_rgba(141,104,71,0.5)] transition-transform hover:scale-[1.03] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{phase === "idle" ? "Start Test" : "Try Again"}</span>
          </button>

          {bestMs !== null && (
            <button
              type="button"
              onClick={resetBest}
              className="inline-flex items-center gap-2 rounded-full border border-[#B08968]/40 bg-[#111111] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#B6A7AD] uppercase transition-colors hover:border-[#8D6847] hover:text-white cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear Best</span>
            </button>
          )}
        </div>
      </div>

      {/* Right Interactive Strike Pad */}
      <div className="lg:col-span-7">
        <motion.button
          type="button"
          onPointerDown={handlePadTrigger}
          whileTap={{ scale: 0.985 }}
          aria-live="polite"
          className={cn(
            "relative flex min-h-[290px] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border p-8 text-center transition-all duration-150 select-none sm:min-h-[340px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08968]",
            phase === "idle" &&
              "border-[#B08968]/45 bg-gradient-to-b from-[#30241A] to-[#21170F] hover:border-[#B08968]",
            phase === "waiting" &&
              "border-[#5D4B3D] bg-[#21170F] shadow-[inset_0_0_60px_rgba(93,75,61,0.5)]",
            phase === "ready" &&
              "border-white/75 bg-gradient-to-br from-[#8D6847] via-[#7A5637] to-[#5D4B3D] shadow-[0_0_70px_0px_rgba(141,104,71,0.7)]",
            phase === "early" && "border-dashed border-[#B08968] bg-[#30241A]",
            phase === "result" &&
              "border-[#8D6847]/60 bg-gradient-to-b from-[#30241A] to-[#21170F]",
          )}
        >
          {phase === "waiting" && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-32 w-32 rounded-full border border-[#B08968]/50 animate-pulse-ring"
            />
          )}

          {phase === "idle" && (
            <>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B08968]/50 bg-[#5D4B3D]/45 text-[#F4EEF0]">
                <Zap className="h-7 w-7 text-[#C8A882]" />
              </div>
              <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                Click To Start Test
              </p>
              <p className="mt-2 max-w-sm text-sm text-[#B6A7AD]">
                Wait for the arena to light up, then tap as fast as possible.
              </p>
            </>
          )}

          {phase === "waiting" && (
            <>
              <div className="mb-4 h-4 w-4 rounded-full bg-[#5D4B3D] shadow-[0_0_24px_#8D6847]" />
              <p className="font-display text-2xl font-bold tracking-wide text-[#E6D6DC] sm:text-3xl">
                Wait For The Signal...
              </p>
              <p className="mt-2 font-mono text-xs tracking-widest text-[#9C8D92] uppercase">
                Steady... Do not click yet
              </p>
            </>
          )}

          {phase === "ready" && (
            <>
              <Zap className="mb-3 h-12 w-12 text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.85)]" />
              <p className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                STRIKE NOW!
              </p>
              <p className="mt-2 font-mono text-xs tracking-[0.22em] text-white/90 uppercase">
                Tap Immediately
              </p>
            </>
          )}

          {phase === "early" && (
            <>
              <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                Too Soon!
              </p>
              <p className="mt-2 text-sm text-[#E6D6DC]">
                You jumped the signal. Click anywhere inside this panel to try
                again.
              </p>
            </>
          )}

          {phase === "result" && reactionMs !== null && (
            <>
              <span className="rounded-full border border-[#B08968]/60 bg-[#5D4B3D]/70 px-3.5 py-1 font-mono text-[11px] tracking-widest text-[#F4EEF0] uppercase">
                {getReflexRank(reactionMs)}
              </span>
              <p className="mt-4 font-display text-5xl font-extrabold text-white tabular-nums sm:text-6xl">
                {reactionMs}{" "}
                <span className="text-2xl font-semibold text-[#C8A882]">
                  ms
                </span>
              </p>
              <p className="mt-3 text-sm text-[#B6A7AD]">
                Click anywhere in this arena to run another attempt.
              </p>
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
