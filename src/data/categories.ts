export interface CategoryInfo {
  id: string;
  name: string;
  icon: string;
  description: string;
  totalQuestions: number;
}

export const QUIZ_CATEGORIES: CategoryInfo[] = [
  { id: "js", name: "JavaScript", icon: "⚡", description: "Closures, event loop, prototypes & async", totalQuestions: 45 },
  { id: "ts", name: "TypeScript", icon: "🔷", description: "Generics, utility types, narrowing & infer", totalQuestions: 35 },
  { id: "react", name: "React", icon: "⚛️", description: "Hooks, reconciliation, fibers & state patterns", totalQuestions: 50 },
  { id: "algorithms", name: "Algorithms", icon: "🧩", description: "Sorting, trees, dynamic programming & recursion", totalQuestions: 40 }
];
