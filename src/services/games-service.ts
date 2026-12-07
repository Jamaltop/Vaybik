import type { MemoryBestScore, TicTacToeScore } from "@/types/vaybik";

const KEYS = {
  reactionBest: "vaybik_reaction_best_ms",
  tttScores: "vaybik_ttt_scores",
  memoryBest: "vaybik_memory_best",
} as const;

export const GamesService = {
  getReactionBest(): number | null {
    if (typeof window === "undefined") return null;
    try {
      const val = window.localStorage.getItem(KEYS.reactionBest);
      if (!val) return null;
      const num = Number(val);
      return Number.isFinite(num) && num > 0 ? num : null;
    } catch {
      return null;
    }
  },

  saveReactionBest(ms: number): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(KEYS.reactionBest, String(Math.round(ms)));
    } catch {
      // Ignore storage error
    }
  },

  clearReactionBest(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(KEYS.reactionBest);
    } catch {
      // Ignore storage error
    }
  },

  getTicTacToeScores(): TicTacToeScore {
    const fallback: TicTacToeScore = { xWins: 0, oWins: 0, draws: 0 };
    if (typeof window === "undefined") return fallback;
    try {
      const raw = window.localStorage.getItem(KEYS.tttScores);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw) as Partial<TicTacToeScore>;
      return {
        xWins: Number(parsed.xWins) || 0,
        oWins: Number(parsed.oWins) || 0,
        draws: Number(parsed.draws) || 0,
      };
    } catch {
      return fallback;
    }
  },

  saveTicTacToeScores(scores: TicTacToeScore): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(KEYS.tttScores, JSON.stringify(scores));
    } catch {
      // Ignore storage error
    }
  },

  getMemoryBest(): MemoryBestScore | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(KEYS.memoryBest);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<MemoryBestScore>;
      if (
        typeof parsed.moves === "number" &&
        typeof parsed.seconds === "number"
      ) {
        return { moves: parsed.moves, seconds: parsed.seconds };
      }
      return null;
    } catch {
      return null;
    }
  },

  saveMemoryBest(score: MemoryBestScore): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(KEYS.memoryBest, JSON.stringify(score));
    } catch {
      // Ignore storage error
    }
  },
};
