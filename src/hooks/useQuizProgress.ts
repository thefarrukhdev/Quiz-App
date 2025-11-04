import { useState, useEffect } from "react";
import { QuizSession } from "../types/quiz";

const STORAGE_KEY = "quiz_active_session";

export function useQuizProgress() {
  const [session, setSession] = useState<QuizSession | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const saveProgress = (newSession: QuizSession) => {
    setSession(newSession);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSession));
    } catch (e) {
      console.warn("Could not save quiz session", e);
    }
  };

  const clearProgress = () => {
    setSession(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return { session, saveProgress, clearProgress };
}
