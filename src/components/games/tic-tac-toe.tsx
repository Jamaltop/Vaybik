"use client";

import { motion } from "framer-motion";
import { Bot, RotateCcw, Trash2, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { GamesService } from "@/services/games-service";
import { cn } from "@/shared/lib/cn";
import type { TicTacToeScore } from "@/types/vaybik";

type CellValue = "X" | "O" | null;
type GameMode = "2p" | "ai";

const CELL_KEYS = [
  "r1c1",
  "r1c2",
  "r1c3",
  "r2c1",
  "r2c2",
  "r2c3",
  "r3c1",
  "r3c2",
  "r3c3",
] as const;

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

function evaluateBoard(board: CellValue[]): {
  winner: "X" | "O" | null;
  line: number[] | null;
  isDraw: boolean;
} {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c], isDraw: false };
    }
  }
  const isDraw = board.every((cell) => cell !== null);
  return { winner: null, line: null, isDraw };
}

function chooseBotMove(board: CellValue[]): number {
  const emptyIndices = board
    .map((v, i) => (v === null ? i : -1))
    .filter((i) => i !== -1);

  // 1. Win if possible
  for (const idx of emptyIndices) {
    const copy = [...board];
    copy[idx] = "O";
    if (evaluateBoard(copy).winner === "O") return idx;
  }

  // 2. Block player X
  for (const idx of emptyIndices) {
    const copy = [...board];
    copy[idx] = "X";
    if (evaluateBoard(copy).winner === "X") return idx;
  }

  // 3. Center or corner preference
  if (board[4] === null) return 4;
  const corners = [0, 2, 6, 8].filter((i) => board[i] === null);
  if (corners.length > 0) {
    return corners[Math.floor(Math.random() * corners.length)];
  }

  return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
}

export function TicTacToeGame() {
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(null));
  const [turn, setTurn] = useState<"X" | "O">("X");
  const [mode, setMode] = useState<GameMode>("2p");
  const [scores, setScores] = useState<TicTacToeScore>({
    xWins: 0,
    oWins: 0,
    draws: 0,
  });
  const [roundRecorded, setRoundRecorded] = useState(false);

  useEffect(() => {
    setScores(GamesService.getTicTacToeScores());
  }, []);

  const { winner, line, isDraw } = evaluateBoard(board);
  const gameOver = Boolean(winner || isDraw);

  // Record score once per finished round
  useEffect(() => {
    if (!gameOver || roundRecorded) return;
    setRoundRecorded(true);

    setScores((prev) => {
      const next: TicTacToeScore = {
        xWins: prev.xWins + (winner === "X" ? 1 : 0),
        oWins: prev.oWins + (winner === "O" ? 1 : 0),
        draws: prev.draws + (isDraw ? 1 : 0),
      };
      GamesService.saveTicTacToeScores(next);
      return next;
    });

    if (winner) {
      toast.success(
        mode === "ai" && winner === "O"
          ? "Vaybik Bot claimed this round!"
          : `Player ${winner} wins the round!`,
      );
    } else if (isDraw) {
      toast("Deadlock! Round ended in a draw.");
    }
  }, [gameOver, isDraw, mode, roundRecorded, winner]);

  // Bot turn in AI mode
  useEffect(() => {
    if (mode !== "ai" || turn !== "O" || gameOver) return;

    const timer = window.setTimeout(() => {
      const move = chooseBotMove(board);
      if (move === undefined) return;
      setBoard((prev) => {
        if (prev[move] !== null) return prev;
        const next = [...prev];
        next[move] = "O";
        return next;
      });
      setTurn("X");
    }, 360);

    return () => window.clearTimeout(timer);
  }, [board, gameOver, mode, turn]);

  const handleCellClick = (index: number) => {
    if (board[index] !== null || gameOver) return;
    if (mode === "ai" && turn === "O") return;

    const nextBoard = [...board];
    nextBoard[index] = turn;
    setBoard(nextBoard);
    setTurn(turn === "X" ? "O" : "X");
  };

  const restartRound = () => {
    setBoard(Array(9).fill(null));
    setTurn("X");
    setRoundRecorded(false);
  };

  const handleModeSwitch = (nextMode: GameMode) => {
    setMode(nextMode);
    setBoard(Array(9).fill(null));
    setTurn("X");
    setRoundRecorded(false);
  };

  const resetAllScores = () => {
    const zero: TicTacToeScore = { xWins: 0, oWins: 0, draws: 0 };
    setScores(zero);
    GamesService.saveTicTacToeScores(zero);
    restartRound();
    toast("Tic-Tac-Toe scoreboard cleared.");
  };

  return (
    <div className="grid items-center gap-8 lg:grid-cols-12">
      {/* Left: Controls & Scoreboard */}
      <div className="space-y-6 lg:col-span-5">
        <div>
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#C8A882] uppercase">
            Strategy Duel
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            Tic-Tac-Toe
          </h3>
          <p className="mt-2 text-sm text-[#A5989D]">
            Play head-to-head with a friend on the same screen or challenge the
            Vaybik Bot between rounds.
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="inline-flex rounded-xl border border-[#B08968]/35 bg-[#0D0A0B] p-1">
          <button
            type="button"
            onClick={() => handleModeSwitch("2p")}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer",
              mode === "2p"
                ? "bg-gradient-to-r from-[#5D4B3D] to-[#8D6847] text-white shadow-sm"
                : "text-[#A5989D] hover:text-white",
            )}
          >
            <Users className="h-3.5 w-3.5" />
            <span>2 Players</span>
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch("ai")}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer",
              mode === "ai"
                ? "bg-gradient-to-r from-[#5D4B3D] to-[#8D6847] text-white shadow-sm"
                : "text-[#A5989D] hover:text-white",
            )}
          >
            <Bot className="h-3.5 w-3.5" />
            <span>vs Vaybik Bot</span>
          </button>
        </div>

        {/* Scoreboard */}
        <div className="grid grid-cols-3 gap-3">
          <div
            className={cn(
              "rounded-2xl border p-3.5 text-center transition-colors",
              !gameOver && turn === "X"
                ? "border-[#F4EEF0]/45 bg-[#1B1517]"
                : "border-[#B08968]/25 bg-[#0D0A0B]",
            )}
          >
            <p className="font-mono text-[10px] tracking-wider text-[#B6A7AD] uppercase">
              Player X
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
              {scores.xWins}
            </p>
          </div>

          <div className="rounded-2xl border border-[#B08968]/25 bg-[#0D0A0B] p-3.5 text-center">
            <p className="font-mono text-[10px] tracking-wider text-[#A5989D] uppercase">
              Draws
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#D8C7CD] tabular-nums">
              {scores.draws}
            </p>
          </div>

          <div
            className={cn(
              "rounded-2xl border p-3.5 text-center transition-colors",
              !gameOver && turn === "O"
                ? "border-[#B08968]/75 bg-[#30241A]"
                : "border-[#B08968]/25 bg-[#0D0A0B]",
            )}
          >
            <p className="font-mono text-[10px] tracking-wider text-[#C8A882] uppercase">
              {mode === "ai" ? "Bot O" : "Player O"}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#F4EEF0] tabular-nums">
              {scores.oWins}
            </p>
          </div>
        </div>

        {/* Status Banner */}
        <div className="rounded-2xl border border-[#B08968]/40 bg-[#30241A] px-4 py-3">
          <p className="font-mono text-xs tracking-wider text-[#F4EEF0] uppercase">
            {winner ? (
              <span className="text-[#E4D7C8]">
                Victory:{" "}
                <strong className="text-white">
                  {mode === "ai" && winner === "O"
                    ? "Vaybik Bot (O)"
                    : `Player ${winner}`}
                </strong>{" "}
                wins!
              </span>
            ) : isDraw ? (
              <span>Draw — Nobody blinked. Play again!</span>
            ) : (
              <span>
                Current Turn:{" "}
                <strong
                  className={turn === "X" ? "text-white" : "text-[#C8A882]"}
                >
                  {mode === "ai" && turn === "O"
                    ? "Vaybik Bot thinking..."
                    : `Player ${turn}`}
                </strong>
              </span>
            )}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={restartRound}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5D4B3D] to-[#8D6847] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase shadow-[0_0_24px_-6px_rgba(141,104,71,0.5)] transition-transform hover:scale-[1.03] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restart Round</span>
          </button>

          <button
            type="button"
            onClick={resetAllScores}
            className="inline-flex items-center gap-2 rounded-full border border-[#B08968]/40 bg-[#111111] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#B6A7AD] uppercase transition-colors hover:border-[#8D6847] hover:text-white cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Reset Score</span>
          </button>
        </div>
      </div>

      {/* Right: Interactive 3x3 Board */}
      <div className="flex justify-center lg:col-span-7">
        <div className="grid w-full max-w-[360px] grid-cols-3 gap-3 rounded-3xl border border-[#B08968]/40 bg-[#0B090A] p-4 shadow-[0_24px_60px_-20px_rgba(93,75,61,0.45)] sm:max-w-[390px] sm:gap-3.5 sm:p-5">
          {board.map((cell, idx) => {
            const isWinningCell = line?.includes(idx) ?? false;
            return (
              <motion.button
                key={CELL_KEYS[idx]}
                type="button"
                whileTap={!cell && !gameOver ? { scale: 0.94 } : undefined}
                onClick={() => handleCellClick(idx)}
                disabled={Boolean(cell) || gameOver}
                aria-label={`Board cell ${idx + 1}${cell ? `, ${cell}` : ", empty"}`}
                className={cn(
                  "relative flex aspect-square items-center justify-center rounded-2xl border transition-all duration-200",
                  isWinningCell
                    ? "border-[#B08968] bg-gradient-to-br from-[#5D4B3D] to-[#8D6847]/80 md:shadow-[0_0_28px_-4px_rgba(141,104,71,0.55)]"
                    : cell
                      ? "border-[#B08968]/35 bg-[#30241A]"
                      : "border-[#B08968]/25 bg-[#111111] hover:border-[#8D6847]/70 hover:bg-[#30241A] cursor-pointer",
                )}
              >
                {cell === "X" && (
                  <svg
                    viewBox="0 0 64 64"
                    className="h-12 w-12 sm:h-14 sm:w-14"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M16 16L48 48"
                      stroke="#F4EEF0"
                      strokeWidth="6"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.22 }}
                    />
                    <motion.path
                      d="M48 16L16 48"
                      stroke="#F4EEF0"
                      strokeWidth="6"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.22, delay: 0.08 }}
                    />
                  </svg>
                )}

                {cell === "O" && (
                  <svg
                    viewBox="0 0 64 64"
                    className="h-12 w-12 sm:h-14 sm:w-14"
                    aria-hidden="true"
                  >
                    <motion.circle
                      cx="32"
                      cy="32"
                      r="17"
                      fill="none"
                      stroke={isWinningCell ? "#FFFFFF" : "#C8A882"}
                      strokeWidth="6"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.28 }}
                    />
                  </svg>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
