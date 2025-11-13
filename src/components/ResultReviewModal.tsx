import React from "react";
import { Question } from "../types/quiz";

interface Props {
  questions: Question[];
  userAnswers: Record<string, number>;
  isOpen: boolean;
  onClose: () => void;
}

export const ResultReviewModal: React.FC<Props> = ({
  questions,
  userAnswers,
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-xl p-6 shadow-2xl border border-gray-200 dark:border-gray-800">
        <div className="flex justify-between items-center pb-4 mb-4 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold">Review Your Answers</h2>
          <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-700">✕</button>
        </div>
        <div className="space-y-4">
          {questions.map((q, idx) => {
            const userAns = userAnswers[q.id];
            const isCorrect = userAns === q.correctAnswer;
            return (
              <div key={q.id} className={`p-4 rounded-lg border ${isCorrect ? "border-emerald-500/30 bg-emerald-500/5" : "border-rose-500/30 bg-rose-500/5"}`}>
                <p className="font-medium text-sm mb-2">{idx + 1}. {q.question}</p>
                <div className="text-xs space-y-1">
                  <p className={isCorrect ? "text-emerald-600 font-semibold" : "text-rose-600"}>
                    Your answer: {q.options[userAns] || "Not answered"}
                  </p>
                  {!isCorrect && (
                    <p className="text-emerald-600 font-semibold">
                      Correct answer: {q.options[q.correctAnswer]}
                    </p>
                  )}
                  {q.explanation && (
                    <p className="text-gray-500 mt-2 text-xs italic">💡 {q.explanation}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
