import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_CATEGORIES, type QuizCategory } from '../data/quizData';

const BEST_SCORES_KEY = 'astronex_quiz_best_scores';

type BestScores = Record<string, { score: number; total: number }>;

export const QuizView: React.FC = () => {
  const [selectedQuizId, setSelectedQuizId] = useState<QuizCategory['id']>('solar-system');
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);
  const [bestScores, setBestScores] = useState<BestScores>(() => {
    try {
      const saved = localStorage.getItem(BEST_SCORES_KEY);
      return saved ? (JSON.parse(saved) as BestScores) : {};
    } catch {
      return {};
    }
  });

  const activeQuiz =
    QUIZ_CATEGORIES.find((q) => q.id === selectedQuizId) ?? QUIZ_CATEGORIES[0];
  const currentQuestion = activeQuiz.questions[questionIndex];

  useEffect(() => {
    try {
      localStorage.setItem(BEST_SCORES_KEY, JSON.stringify(bestScores));
    } catch {
      // Ignore storage quota errors
    }
  }, [bestScores]);

  const handleSelectQuiz = (id: QuizCategory['id']) => {
    setSelectedQuizId(id);
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleChooseOption = (optionIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIndex);
    const isCorrect = optionIndex === currentQuestion.correctIndex;
    const updatedScore = isCorrect ? score + 1 : score;
    if (isCorrect) {
      setScore(updatedScore);
    }

    if (questionIndex + 1 === activeQuiz.questions.length) {
      setBestScores((prev) => {
        const currentBest = prev[activeQuiz.id]?.score ?? -1;
        if (updatedScore > currentBest) {
          return {
            ...prev,
            [activeQuiz.id]: { score: updatedScore, total: activeQuiz.questions.length },
          };
        }
        return prev;
      });
    }
  };

  const handleNext = () => {
    if (questionIndex + 1 < activeQuiz.questions.length) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const getResultFeedback = (finalScore: number, total: number): string => {
    const ratio = finalScore / total;
    if (ratio >= 0.9) {
      return 'Outstanding command of cosmic science! You scored at mission-specialist level.';
    }
    if (ratio >= 0.7) {
      return 'Strong performance! You have a solid grasp of planetary and spaceflight fundamentals.';
    }
    if (ratio >= 0.5) {
      return 'Good effort! Review the Solar System Explorer and Space Missions to boost your score.';
    }
    return 'Great starting point! Explore the ASTRONEX AI Chatbot and Glossary, then try again.';
  };

  return (
    <div className="space-y-8">
      {/* Header & Quiz Category Switcher */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-indigo-900/60 dark:bg-[#0D1326]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
              Interactive Assessment · 3 Tracks · 30 Verified Questions
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Space Knowledge Quizzes
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Select a track below to test your knowledge with instant scientific explanations and
              saved personal best scores.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 shrink-0">
            {QUIZ_CATEGORIES.map((cat) => {
              const active = cat.id === activeQuiz.id;
              const best = bestScores[cat.id];
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectQuiz(cat.id)}
                  className={`rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-300 dark:border-indigo-950 dark:bg-[#080C1B] dark:text-slate-200 dark:hover:border-indigo-700'
                  }`}
                >
                  <div className="text-xs font-semibold whitespace-nowrap">{cat.title}</div>
                  <div
                    className={`mt-1 font-mono text-[11px] tabular-nums ${
                      active ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {best ? `Best: ${best.score}/${best.total}` : '10 Questions'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Quiz Panel */}
      <section className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-indigo-900/60 dark:bg-[#0D1326]">
        {!finished ? (
          <div>
            {/* Progress & Live Score */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-indigo-950">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {activeQuiz.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {activeQuiz.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs tabular-nums">
                <span className="text-slate-600 dark:text-slate-300">
                  Question {questionIndex + 1} / {activeQuiz.questions.length}
                </span>
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  Score: {score}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 transition-all duration-300"
                style={{
                  width: `${((questionIndex + (selectedOption !== null ? 1 : 0)) / activeQuiz.questions.length) * 100}%`,
                }}
              />
            </div>

            {/* Question Prompt */}
            <h3 className="mt-6 font-display text-xl font-semibold text-slate-900 dark:text-white leading-snug">
              {currentQuestion.question}
            </h3>

            {/* Answer Options */}
            <div className="mt-5 space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                const hasAnswered = selectedOption !== null;

                let optionClasses =
                  'border-slate-200 bg-slate-50/70 text-slate-900 hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-indigo-950 dark:bg-[#080C1B] dark:text-slate-100 dark:hover:border-indigo-700';

                if (hasAnswered) {
                  if (isCorrect) {
                    optionClasses =
                      'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500/80 dark:bg-emerald-950/40 dark:text-emerald-100';
                  } else if (isSelected) {
                    optionClasses =
                      'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500/80 dark:bg-rose-950/40 dark:text-rose-100';
                  } else {
                    optionClasses =
                      'border-slate-200/70 bg-slate-50/40 text-slate-500 dark:border-indigo-950/60 dark:bg-[#070A16] dark:text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleChooseOption(idx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm sm:text-base font-medium transition-all cursor-pointer disabled:cursor-default ${optionClasses}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{option}</span>
                    </div>

                    {hasAnswered && isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
                        <CheckCircle2 className="h-4 w-4" />
                        Correct
                      </span>
                    )}
                    {hasAnswered && isSelected && !isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-300 shrink-0">
                        <XCircle className="h-4 w-4" />
                        Incorrect
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation & Next Button */}
            {selectedOption !== null && (
              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-indigo-900/60 dark:bg-[#080C1B]">
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  Scientific Explanation
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {currentQuestion.explanation}
                </p>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors cursor-pointer"
                  >
                    {questionIndex + 1 < activeQuiz.questions.length
                      ? 'Next Question'
                      : 'View Final Score'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-300">
              <Award className="h-8 w-8" />
            </div>
            <p className="mt-4 text-xs font-medium text-indigo-600 dark:text-indigo-400">
              Quiz Completed · {activeQuiz.title}
            </p>
            <h2 className="mt-1 font-display text-4xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
              {score} / {activeQuiz.questions.length}
            </h2>
            <p className="mt-2 font-mono text-sm tabular-nums text-slate-500 dark:text-slate-400">
              Accuracy: {Math.round((score / activeQuiz.questions.length) * 100)}%
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {getResultFeedback(score, activeQuiz.questions.length)}
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Restart Quiz
              </button>
              {QUIZ_CATEGORIES.filter((q) => q.id !== activeQuiz.id).map((other) => (
                <button
                  key={other.id}
                  type="button"
                  onClick={() => handleSelectQuiz(other.id)}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-indigo-800 dark:text-slate-200 dark:hover:bg-indigo-950/60 transition-colors cursor-pointer"
                >
                  Try {other.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
