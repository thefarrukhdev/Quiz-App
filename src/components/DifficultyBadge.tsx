import React from "react";
import { Difficulty } from "../types/quiz";

interface Props {
  difficulty: Difficulty;
  className?: string;
}

export const DifficultyBadge: React.FC<Props> = ({ difficulty, className = "" }) => {
  const colors: Record<Difficulty, string> = {
    easy: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300",
    medium: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-300",
    hard: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-300"
  };

  return (
    <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${colors[difficulty]} ${className}`}>
      {difficulty.toUpperCase()}
    </span>
  );
};
