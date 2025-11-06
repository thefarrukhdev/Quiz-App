import React from "react";

interface Props {
  streak: number;
}

export const ScoreStreakIndicator: React.FC<Props> = ({ streak }) => {
  if (streak < 2) return null;

  return (
    <div className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full font-bold text-xs shadow-md animate-bounce">
      <span>🔥</span>
      <span>{streak}x STREAK!</span>
    </div>
  );
};
