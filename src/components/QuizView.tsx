import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ALGORITHM_ORDER, ALGORITHMS_META } from '../data/algorithmsMeta';
import { ALGORITHM_QUIZZES } from '../data/quizzes';
import { AlgorithmId } from '../types/algorithm';

interface QuizViewProps {
  algorithmId: AlgorithmId;
  onCompleteQuiz: (algorithmId: AlgorithmId, score: number) => void;
  onBackToLearn: () => void;
  onNextAlgorithm: (nextId: AlgorithmId) => void;
  onBackHome: () => void;
}

export function QuizView({
  algorithmId,
  onCompleteQuiz,
  onBackToLearn,
  onNextAlgorithm,
  onBackHome,
}: QuizViewProps) {
  const meta = ALGORITHMS_META[algorithmId];
  const questions = ALGORITHM_QUIZZES[algorithmId];

  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Reset quiz when algorithmId changes
  useEffect(() => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  }, [algorithmId]);

  const currentQuestion = questions[questionIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect =
    hasAnswered && selectedOption === currentQuestion.correctIndex;

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 10);
    }
  };

  const handleNextQuestion = () => {
    if (questionIndex + 1 < questions.length) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
      onCompleteQuiz(algorithmId, score);
    }
  };

  const handleRetry = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  const currentOrderIdx = ALGORITHM_ORDER.indexOf(algorithmId);
  const nextAlgoId =
    ALGORITHM_ORDER[(currentOrderIdx + 1) % ALGORITHM_ORDER.length];
  const nextAlgoMeta = ALGORITHMS_META[nextAlgoId];

  if (isFinished) {
    const starsEarned = Math.max(1, Math.round((score / 50) * 5));
    const finalMessage =
      score === 50
        ? 'Perfect score! You have mastered this algorithm.'
        : score >= 40
        ? 'Great work! You have a strong grasp of the mechanics.'
        : score >= 30
        ? 'Solid progress. Review the animation once more to lock in every detail.'
        : 'Good warm-up! Step through the visualization again and retry.';

    return (
      <main className="mx-auto max-w-[720px] px-4 py-12 sm:px-6">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-slate-800 bg-[#111827] p-6 sm:p-8 text-center space-y-6"
        >
          <div className="space-y-2">
            <p className="text-sm font-medium text-sky-400">
              {meta.title} · Quiz Complete
            </p>
            <h1 className="font-display text-3xl font-bold text-slate-50 tabular-nums">
              {score} / 50 Points
            </h1>
          </div>

          {/* 5-Star Rating */}
          <div
            className="flex items-center justify-center gap-2"
            aria-label={`${starsEarned} out of 5 stars`}
          >
            {Array.from({ length: 5 }, (_, idx) => {
              const filled = idx < starsEarned;
              return (
                <Star
                  key={idx}
                  className={`h-7 w-7 transition-colors ${
                    filled
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-700'
                  }`}
                />
              );
            })}
          </div>

          <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-300">
            {finalMessage}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-slate-800/80">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-700 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Retry</span>
            </button>

            <button
              type="button"
              onClick={onBackToLearn}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Review Visualizer</span>
            </button>

            <button
              type="button"
              onClick={() => onNextAlgorithm(nextAlgoId)}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap cursor-pointer"
            >
              <span>Next: {nextAlgoMeta.shortTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="text-xs font-medium text-slate-400 transition-colors hover:text-slate-200 cursor-pointer"
            >
              Return to Overview
            </button>
          </div>
        </motion.section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[780px] px-4 py-8 sm:px-6 sm:py-12">
      {/* Quiz Top Bar */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToLearn}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-sky-400 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to {meta.shortTitle}</span>
        </button>

        <div className="flex items-center gap-4 text-sm tabular-nums">
          <span className="text-slate-400">
            Question {questionIndex + 1} of {questions.length}
          </span>
          <span className="font-mono font-semibold text-sky-400">
            {score} pts
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
        <motion.div
          animate={{
            width: `${((questionIndex + (hasAnswered ? 1 : 0)) / questions.length) * 100}%`,
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-sky-400"
        />
      </div>

      {/* Question Card */}
      <section className="rounded-xl border border-slate-800 bg-[#111827] p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-400">
            {meta.title} Checkpoint
          </p>
          <h1 className="font-display text-xl font-bold leading-snug text-slate-50 sm:text-2xl">
            {currentQuestion.question}
          </h1>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((optionText, idx) => {
            const isSelected = selectedOption === idx;
            const isRightOption = idx === currentQuestion.correctIndex;

            let optionClasses =
              'border-slate-800 bg-[#0B101D] text-slate-200 hover:border-slate-600 hover:bg-slate-900';
            if (hasAnswered) {
              if (isRightOption) {
                optionClasses =
                  'border-emerald-500/70 bg-emerald-500/15 text-emerald-100';
              } else if (isSelected) {
                optionClasses =
                  'border-rose-500/70 bg-rose-500/15 text-rose-100';
              } else {
                optionClasses =
                  'border-slate-800/70 bg-[#0B101D]/60 text-slate-500';
              }
            }

            const letter = String.fromCharCode(65 + idx);

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors ${optionClasses} ${
                  hasAnswered ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-slate-900 font-mono text-xs font-semibold text-slate-300">
                    {letter}
                  </span>
                  <span className="leading-relaxed">{optionText}</span>
                </div>

                {hasAnswered && isRightOption && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                )}
                {hasAnswered && isSelected && !isRightOption && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Feedback Panel */}
        {hasAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className={`rounded-xl border p-4 space-y-2 ${
              isCorrect
                ? 'border-emerald-500/40 bg-emerald-500/10'
                : 'border-rose-500/40 bg-rose-500/10'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-300">Correct · +10 points</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-400" />
                  <span className="text-rose-300">Incorrect · 0 points</span>
                </>
              )}
            </div>
            <p className="text-sm leading-relaxed text-slate-200">
              {currentQuestion.explanation}
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap cursor-pointer"
              >
                <span>
                  {questionIndex + 1 < questions.length
                    ? 'Next Question'
                    : 'View Results'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </section>
    </main>
  );
}
