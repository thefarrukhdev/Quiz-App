export function calculateQuestionScore(
  isCorrect: boolean,
  secondsLeft: number,
  totalSeconds: number,
  currentStreak: number
): number {
  if (!isCorrect) return 0;

  const basePoints = 100;
  const speedBonus = Math.round((secondsLeft / totalSeconds) * 50);
  const streakMultiplier = 1 + Math.min(currentStreak, 5) * 0.1;

  return Math.round((basePoints + speedBonus) * streakMultiplier);
}
