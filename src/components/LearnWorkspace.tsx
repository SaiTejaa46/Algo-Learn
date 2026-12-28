import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { generateBucketSortSteps } from '../algorithms/bucketSort';
import { generateFibonacciSearchSteps } from '../algorithms/fibonacciSearch';
import { generateKmpSteps } from '../algorithms/kmpSearch';
import { generateMergeSortSteps } from '../algorithms/mergeSort';
import { generateQuickSortSteps } from '../algorithms/quickSort';
import { generateRadixSortSteps } from '../algorithms/radixSort';
import { ALGORITHMS_META } from '../data/algorithmsMeta';
import {
  AlgorithmId,
  AlgorithmStep,
  BucketSortStep,
  FibonacciStep,
  KmpStep,
  RadixStep,
  SortStep,
} from '../types/algorithm';
import { BucketVisualizer } from './BucketVisualizer';
import { CodePanel } from './CodePanel';
import { ComplexitySection } from './ComplexitySection';
import { FibonacciVisualizer } from './FibonacciVisualizer';
import { KmpVisualizer } from './KmpVisualizer';
import { RadixVisualizer } from './RadixVisualizer';
import { SortVisualizer } from './SortVisualizer';

interface LearnWorkspaceProps {
  algorithmId: AlgorithmId;
  bestQuizScore: number | null;
  onBackHome: () => void;
  onStartQuiz: () => void;
}

const KMP_PRESETS: { text: string; pattern: string }[] = [
  { text: 'ABABDABACDABABCABAB', pattern: 'ABABCABAB' },
  { text: 'AABAACAADAABAABA', pattern: 'AABA' },
  { text: 'AAACAAAAACAAACAAAAAC', pattern: 'AAACAAAAAC' },
  { text: 'GCATCGCAGAGAGTATACAGTACG', pattern: 'GCAGAGAG' },
  { text: 'ABABABABCABABABD', pattern: 'ABABABD' },
];

export function LearnWorkspace({
  algorithmId,
  bestQuizScore,
  onBackHome,
  onStartQuiz,
}: LearnWorkspaceProps) {
  const meta = ALGORITHMS_META[algorithmId];
  const isKmp = algorithmId === 'kmp-search';
  const isFibonacci = algorithmId === 'fibonacci-search';

  const [isPlaying, setIsPlaying] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);

  const [sortNumbers, setSortNumbers] = useState<number[]>(
    meta.defaultSortInput ?? [38, 27, 43, 12, 54, 19, 68, 9]
  );
  const [sortInputText, setSortInputText] = useState(
    (meta.defaultSortInput ?? [38, 27, 43, 12, 54, 19, 68, 9]).join(', ')
  );

  const [fibArray, setFibArray] = useState<number[]>(
    meta.defaultSearchInput?.array ?? [10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 96]
  );
  const [fibTarget, setFibTarget] = useState<number>(
    meta.defaultSearchInput?.target ?? 85
  );
  const [fibArrayInput, setFibArrayInput] = useState(
    (meta.defaultSearchInput?.array ?? [10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 96]).join(', ')
  );
  const [fibTargetInput, setFibTargetInput] = useState(
    String(meta.defaultSearchInput?.target ?? 85)
  );

  const [kmpText, setKmpText] = useState(
    meta.defaultKmpInput?.text ?? 'ABABDABACDABABCABAB'
  );
  const [kmpPattern, setKmpPattern] = useState(
    meta.defaultKmpInput?.pattern ?? 'ABABCABAB'
  );
  const [kmpTextInput, setKmpTextInput] = useState(
    meta.defaultKmpInput?.text ?? 'ABABDABACDABABCABAB'
  );
  const [kmpPatternInput, setKmpPatternInput] = useState(
    meta.defaultKmpInput?.pattern ?? 'ABABCABAB'
  );

  const [inputError, setInputError] = useState<string | null>(null);

  useEffect(() => {
    const nextMeta = ALGORITHMS_META[algorithmId];
    setIsPlaying(false);
    setStepIndex(0);
    setInputError(null);

    if (algorithmId === 'kmp-search') {
      const def = nextMeta.defaultKmpInput ?? {
        text: 'ABABDABACDABABCABAB',
        pattern: 'ABABCABAB',
      };
      setKmpText(def.text);
      setKmpPattern(def.pattern);
      setKmpTextInput(def.text);
      setKmpPatternInput(def.pattern);
    } else if (algorithmId === 'fibonacci-search') {
      const def = nextMeta.defaultSearchInput ?? {
        array: [10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 96],
        target: 85,
      };
      setFibArray(def.array);
      setFibTarget(def.target);
      setFibArrayInput(def.array.join(', '));
      setFibTargetInput(String(def.target));
    } else {
      const defArr = nextMeta.defaultSortInput ?? [38, 27, 43, 12, 54, 19, 68, 9];
      setSortNumbers(defArr);
      setSortInputText(defArr.join(', '));
    }
  }, [algorithmId]);

  const steps: AlgorithmStep[] = useMemo(() => {
    if (algorithmId === 'merge-sort') {
      return generateMergeSortSteps(sortNumbers);
    }
    if (algorithmId === 'quick-sort') {
      return generateQuickSortSteps(sortNumbers);
    }
    if (algorithmId === 'radix-sort') {
      return generateRadixSortSteps(sortNumbers);
    }
    if (algorithmId === 'bucket-sort') {
      return generateBucketSortSteps(sortNumbers);
    }
    if (algorithmId === 'fibonacci-search') {
      return generateFibonacciSearchSteps(fibArray, fibTarget);
    }
    return generateKmpSteps(kmpText, kmpPattern);
  }, [algorithmId, sortNumbers, fibArray, fibTarget, kmpText, kmpPattern]);

  const safeIndex = Math.min(stepIndex, Math.max(0, steps.length - 1));
  const currentStep = steps[safeIndex];
  const stepDelayMs = Math.round(650 / speedMultiplier);

  useEffect(() => {
    if (!isPlaying) return;
    if (safeIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
    }, stepDelayMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, safeIndex, steps.length, stepDelayMs]);

  const handleTogglePlay = () => {
    if (safeIndex >= steps.length - 1) {
      setStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIndex(0);
  };

  const handleApplySortInput = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = sortInputText
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (parts.length < 3 || parts.length > 14) {
      setInputError('Enter between 3 and 14 integers separated by commas.');
      return;
    }

    const parsed = parts.map(Number);
    if (parsed.some((n) => !Number.isInteger(n) || n < 1 || n > 99)) {
      setInputError('All values must be whole numbers between 1 and 99.');
      return;
    }

    setInputError(null);
    setIsPlaying(false);
    setStepIndex(0);
    setSortNumbers(parsed);
  };

  const handleApplyFibInput = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = fibArrayInput
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (parts.length < 4 || parts.length > 14) {
      setInputError('Enter between 4 and 14 integers separated by commas.');
      return;
    }

    const parsed = parts.map(Number);
    if (parsed.some((n) => !Number.isInteger(n) || n < 1 || n > 99)) {
      setInputError('All values must be whole numbers between 1 and 99.');
      return;
    }

    const targetNum = Number(fibTargetInput.trim());
    if (!Number.isInteger(targetNum) || targetNum < 1 || targetNum > 99) {
      setInputError('Target must be a whole number between 1 and 99.');
      return;
    }

    const sortedArr = [...parsed].sort((a, b) => a - b);
    setInputError(null);
    setIsPlaying(false);
    setStepIndex(0);
    setFibArray(sortedArr);
    setFibArrayInput(sortedArr.join(', '));
    setFibTarget(targetNum);
  };

  const handleApplyKmpInput = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanText = kmpTextInput.trim().toUpperCase();
    const cleanPattern = kmpPatternInput.trim().toUpperCase();

    if (cleanText.length < 3 || cleanText.length > 26) {
      setInputError('Text must be between 3 and 26 characters.');
      return;
    }
    if (cleanPattern.length < 2 || cleanPattern.length > 10) {
      setInputError('Pattern must be between 2 and 10 characters.');
      return;
    }
    if (cleanPattern.length > cleanText.length) {
      setInputError('Pattern cannot be longer than the text.');
      return;
    }

    setInputError(null);
    setIsPlaying(false);
    setStepIndex(0);
    setKmpText(cleanText);
    setKmpPattern(cleanPattern);
    setKmpTextInput(cleanText);
    setKmpPatternInput(cleanPattern);
  };

  const handleRandomize = () => {
    setInputError(null);
    setIsPlaying(false);
    setStepIndex(0);

    if (isKmp) {
      const otherPresets = KMP_PRESETS.filter(
        (p) => p.text !== kmpText || p.pattern !== kmpPattern
      );
      const chosen =
        otherPresets[Math.floor(Math.random() * otherPresets.length)] ??
        KMP_PRESETS[0];
      setKmpText(chosen.text);
      setKmpPattern(chosen.pattern);
      setKmpTextInput(chosen.text);
      setKmpPatternInput(chosen.pattern);
    } else if (isFibonacci) {
      const uniqueSet = new Set<number>();
      while (uniqueSet.size < 10) {
        uniqueSet.add(Math.floor(Math.random() * 88) + 6);
      }
      const sortedArr = Array.from(uniqueSet).sort((a, b) => a - b);
      const pickExisting = Math.random() < 0.8;
      const nextTarget = pickExisting
        ? sortedArr[Math.floor(Math.random() * sortedArr.length)]
        : Math.floor(Math.random() * 88) + 6;
      setFibArray(sortedArr);
      setFibTarget(nextTarget);
      setFibArrayInput(sortedArr.join(', '));
      setFibTargetInput(String(nextTarget));
    } else {
      const len = algorithmId === 'bucket-sort' ? 10 : 8;
      const randomArr = Array.from(
        { length: len },
        () => Math.floor(Math.random() * 88) + 5
      );
      setSortNumbers(randomArr);
      setSortInputText(randomArr.join(', '));
    }
  };

  return (
    <main className="mx-auto max-w-[1360px] px-4 py-7 sm:px-6 space-y-6">
      {/* 1. Algorithm Header & Concise GeeksforGeeks-Style Explanation */}
      <section className="space-y-5 border-b border-slate-800/80 pb-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-2.5">
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1 font-medium text-slate-300 transition-colors hover:text-sky-400 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Algorithms</span>
              </button>
              <span aria-hidden="true">·</span>
              <span>{meta.category}</span>
              <span aria-hidden="true">·</span>
              <span>C Language</span>
            </div>

            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              {meta.title}
            </h1>

            <p className="text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              {meta.plainEnglish}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end shrink-0">
            <button
              type="button"
              onClick={onStartQuiz}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 whitespace-nowrap cursor-pointer"
            >
              <HelpCircle className="h-4 w-4" />
              <span>Take {meta.shortTitle} Quiz</span>
              {bestQuizScore !== null && (
                <span className="font-mono text-xs opacity-80">
                  ({bestQuizScore}/50)
                </span>
              )}
            </button>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono tabular-nums">
              <span>
                Best <strong className="text-slate-200">{meta.complexity.best}</strong>
              </span>
              <span>
                Avg <strong className="text-slate-200">{meta.complexity.average}</strong>
              </span>
              <span>
                Worst <strong className="text-slate-200">{meta.complexity.worst}</strong>
              </span>
              <span>
                Space <strong className="text-slate-200">{meta.complexity.space}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Concise Step-by-Step Algorithm Mechanics */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-sm font-semibold text-slate-200">
              How {meta.title} Works
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
              {meta.properties.map((prop, idx) => (
                <span key={prop.label}>
                  {idx > 0 && (
                    <span className="mr-4 text-slate-700" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span className="text-slate-400">{prop.label}: </span>
                  <strong className="font-medium text-slate-200">{prop.value}</strong>
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {meta.detailedBreakdown.map((part) => (
              <div
                key={part.title}
                className="rounded-xl border border-slate-800 bg-[#111827] p-4 space-y-1.5"
              >
                <h3 className="font-display text-sm font-bold text-sky-400">
                  {part.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-300">
                  {part.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Time & Space Complexity Visualization Section */}
      <ComplexitySection meta={meta} />

      {/* 3. C Code Trace & Array/Pattern Animation at the Bottom */}
      <section aria-label="C Code Trace and Array Animation" className="space-y-4 pt-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-50 sm:text-xl">
            {isKmp ? 'C Code Trace & Pattern Animation' : 'C Code Trace & Array Animation'}
          </h2>
          <p className="text-xs text-slate-400">
            Step through the C code on the left to watch each array comparison and movement below.
          </p>
        </div>

        {/* Custom Input & Playback Controls Toolbar */}
        <div className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-[#111827] p-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col gap-1.5">
            {isKmp ? (
              <form
                onSubmit={handleApplyKmpInput}
                className="flex flex-wrap items-center gap-2"
              >
                <label className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-medium text-slate-300">Text</span>
                  <input
                    type="text"
                    value={kmpTextInput}
                    onChange={(e) => setKmpTextInput(e.target.value)}
                    maxLength={26}
                    className="w-44 sm:w-52 rounded-lg border border-slate-700 bg-[#090D16] px-3 py-1.5 font-mono text-xs text-slate-100 focus:border-sky-400 focus:outline-none"
                  />
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-medium text-slate-300">Pattern</span>
                  <input
                    type="text"
                    value={kmpPatternInput}
                    onChange={(e) => setKmpPatternInput(e.target.value)}
                    maxLength={10}
                    className="w-28 sm:w-32 rounded-lg border border-slate-700 bg-[#090D16] px-3 py-1.5 font-mono text-xs text-slate-100 focus:border-sky-400 focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap cursor-pointer"
                >
                  Apply
                </button>
                <button
                  type="button"
                  onClick={handleRandomize}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-slate-100 whitespace-nowrap cursor-pointer"
                >
                  <Shuffle className="h-3.5 w-3.5 text-sky-400" />
                  <span>Randomize</span>
                </button>
              </form>
            ) : isFibonacci ? (
              <form
                onSubmit={handleApplyFibInput}
                className="flex flex-wrap items-center gap-2"
              >
                <label className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-medium text-slate-300">Sorted Array</span>
                  <input
                    type="text"
                    value={fibArrayInput}
                    onChange={(e) => setFibArrayInput(e.target.value)}
                    placeholder="10, 22, 35, 40, 45"
                    className="w-48 sm:w-56 rounded-lg border border-slate-700 bg-[#090D16] px-3 py-1.5 font-mono text-xs text-slate-100 focus:border-sky-400 focus:outline-none"
                  />
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-medium text-slate-300">Target</span>
                  <input
                    type="text"
                    value={fibTargetInput}
                    onChange={(e) => setFibTargetInput(e.target.value)}
                    className="w-16 rounded-lg border border-slate-700 bg-[#090D16] px-3 py-1.5 font-mono text-xs text-slate-100 focus:border-sky-400 focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap cursor-pointer"
                >
                  Apply
                </button>
                <button
                  type="button"
                  onClick={handleRandomize}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-slate-100 whitespace-nowrap cursor-pointer"
                >
                  <Shuffle className="h-3.5 w-3.5 text-sky-400" />
                  <span>Randomize</span>
                </button>
              </form>
            ) : (
              <form
                onSubmit={handleApplySortInput}
                className="flex flex-wrap items-center gap-2"
              >
                <label className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-medium text-slate-300">Array</span>
                  <input
                    type="text"
                    value={sortInputText}
                    onChange={(e) => setSortInputText(e.target.value)}
                    placeholder="38, 27, 43, 12, 54"
                    className="w-56 sm:w-64 rounded-lg border border-slate-700 bg-[#090D16] px-3 py-1.5 font-mono text-xs text-slate-100 focus:border-sky-400 focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap cursor-pointer"
                >
                  Apply
                </button>
                <button
                  type="button"
                  onClick={handleRandomize}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-slate-100 whitespace-nowrap cursor-pointer"
                >
                  <Shuffle className="h-3.5 w-3.5 text-sky-400" />
                  <span>Randomize</span>
                </button>
              </form>
            )}
            {inputError && (
              <p className="text-xs text-rose-400" role="alert">
                {inputError}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset animation"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>

              <button
                type="button"
                onClick={handlePrev}
                disabled={safeIndex === 0}
                aria-label="Previous step"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Prev</span>
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{safeIndex >= steps.length - 1 ? 'Replay' : 'Play'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={safeIndex >= steps.length - 1}
                aria-label="Next step"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2.5 pl-1">
              <label
                htmlFor="speed-slider"
                className="font-mono text-xs text-slate-300 tabular-nums whitespace-nowrap"
              >
                Speed: {speedMultiplier.toFixed(1)}x ({stepDelayMs}ms)
              </label>
              <input
                id="speed-slider"
                type="range"
                min={0.5}
                max={2.5}
                step={0.25}
                value={speedMultiplier}
                onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
                className="h-1.5 w-24 accent-sky-400 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Left C Code Panel + Right Animated Array Visualization */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <CodePanel lines={meta.cCode} activeLine={currentStep.codeLine} />
          </div>

          <div className="space-y-4 lg:col-span-7">
            {currentStep.type === 'kmp' && (
              <KmpVisualizer step={currentStep as KmpStep} />
            )}
            {currentStep.type === 'sort' && (
              <SortVisualizer
                algorithmId={algorithmId}
                step={currentStep as SortStep}
              />
            )}
            {currentStep.type === 'radix' && (
              <RadixVisualizer step={currentStep as RadixStep} />
            )}
            {currentStep.type === 'bucket' && (
              <BucketVisualizer step={currentStep as BucketSortStep} />
            )}
            {currentStep.type === 'fibonacci' && (
              <FibonacciVisualizer step={currentStep as FibonacciStep} />
            )}

            {/* Step Explanation Caption & Scrubber */}
            <div className="rounded-xl border border-slate-800 bg-[#111827] p-4 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-sky-400">
                  What is happening
                </span>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  Step {safeIndex + 1} / {steps.length}
                </span>
              </div>

              <div className="min-h-[44px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${safeIndex}-${currentStep.caption}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="text-sm font-medium leading-relaxed text-slate-100"
                  >
                    {currentStep.caption}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <input
                  type="range"
                  aria-label="Step timeline scrubber"
                  min={0}
                  max={Math.max(0, steps.length - 1)}
                  value={safeIndex}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setStepIndex(Number(e.target.value));
                  }}
                  className="h-1.5 w-full accent-sky-400 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
