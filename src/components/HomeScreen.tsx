import { ArrowRight, CheckCircle2, HelpCircle, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { ALGORITHM_ORDER, ALGORITHMS_META } from '../data/algorithmsMeta';
import { AlgorithmId, UserProgress } from '../types/algorithm';

interface HomeScreenProps {
  progress: UserProgress;
  onSelectLearn: (id: AlgorithmId) => void;
  onSelectQuiz: (id: AlgorithmId) => void;
}

function CardPreview({ id }: { id: AlgorithmId }) {
  if (id === 'merge-sort') {
    const heights = [38, 22, 54, 18, 46, 30, 62, 14];
    const colors = [
      'bg-sky-400',
      'bg-sky-400',
      'bg-amber-400',
      'bg-emerald-400',
      'bg-purple-400',
      'bg-sky-400',
      'bg-emerald-400',
      'bg-rose-400',
    ];
    return (
      <div
        className="flex h-24 items-end gap-1.5 rounded-lg bg-[#070B14] px-4 py-3 border border-slate-800/70"
        aria-hidden="true"
      >
        {heights.map((h, idx) => (
          <div
            key={idx}
            style={{ height: `${h}%` }}
            className={`flex-1 rounded-t-md ${colors[idx]} opacity-90`}
          />
        ))}
      </div>
    );
  }

  if (id === 'quick-sort') {
    const heights = [28, 18, 34, 48, 72, 56, 64, 84];
    const colors = [
      'bg-emerald-400',
      'bg-emerald-400',
      'bg-sky-400',
      'bg-purple-400',
      'bg-amber-400',
      'bg-sky-400',
      'bg-rose-400',
      'bg-sky-400',
    ];
    return (
      <div
        className="flex h-24 items-end gap-1.5 rounded-lg bg-[#070B14] px-4 py-3 border border-slate-800/70"
        aria-hidden="true"
      >
        {heights.map((h, idx) => (
          <div
            key={idx}
            style={{ height: `${h}%` }}
            className={`flex-1 rounded-t-md ${colors[idx]} opacity-90`}
          />
        ))}
      </div>
    );
  }

  if (id === 'radix-sort') {
    const digits = [
      { val: '15', d: '5', active: false },
      { val: '32', d: '2', active: true },
      { val: '45', d: '5', active: false },
      { val: '61', d: '1', active: false },
      { val: '72', d: '2', active: true },
    ];
    return (
      <div
        className="flex h-24 items-center justify-between gap-2 rounded-lg bg-[#070B14] px-4 py-3 border border-slate-800/70 font-mono text-xs"
        aria-hidden="true"
      >
        {digits.map((item, idx) => (
          <div
            key={idx}
            className={`flex flex-1 flex-col items-center justify-center rounded-md border py-2 ${
              item.active
                ? 'border-purple-400/70 bg-purple-500/15 text-purple-100'
                : 'border-slate-800 bg-slate-900/90 text-slate-300'
            }`}
          >
            <span className="font-bold">{item.val}</span>
            <span className="text-[10px] text-amber-300">d:{item.d}</span>
          </div>
        ))}
      </div>
    );
  }

  if (id === 'bucket-sort') {
    const miniBuckets = [
      { label: '0–19', vals: ['8', '11'] },
      { label: '20–39', vals: ['25', '34'] },
      { label: '40–59', vals: ['42', '51'] },
    ];
    return (
      <div
        className="grid h-24 grid-cols-3 gap-2 rounded-lg bg-[#070B14] px-3 py-3 border border-slate-800/70 font-mono text-[11px]"
        aria-hidden="true"
      >
        {miniBuckets.map((b, idx) => (
          <div
            key={b.label}
            className={`flex flex-col justify-between rounded-md border p-2 ${
              idx === 1
                ? 'border-purple-400/60 bg-purple-500/10'
                : 'border-slate-800 bg-slate-900/80'
            }`}
          >
            <span className="text-[10px] text-slate-500">{b.label}</span>
            <div className="flex gap-1">
              {b.vals.map((v) => (
                <span key={v} className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-200">
                  {v}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (id === 'fibonacci-search') {
    const bars = [14, 24, 34, 42, 52, 64, 76, 88];
    return (
      <div
        className="flex h-24 items-end gap-1.5 rounded-lg bg-[#070B14] px-4 py-3 border border-slate-800/70"
        aria-hidden="true"
      >
        {bars.map((h, idx) => (
          <div
            key={idx}
            style={{ height: `${h}%` }}
            className={`flex-1 rounded-t-md ${
              idx < 2
                ? 'bg-slate-700 opacity-35'
                : idx === 5
                ? 'bg-emerald-400'
                : idx === 3
                ? 'bg-amber-400'
                : 'bg-sky-400 opacity-85'
            }`}
          />
        ))}
      </div>
    );
  }

  // KMP Search Preview
  const textChars = ['A', 'B', 'A', 'B', 'C', 'A', 'B'];
  const patChars = ['A', 'B', 'A', 'B'];
  return (
    <div
      className="flex h-24 flex-col justify-center gap-2 rounded-lg bg-[#070B14] px-4 py-3 border border-slate-800/70 font-mono text-xs"
      aria-hidden="true"
    >
      <div className="flex gap-1">
        {textChars.map((ch, idx) => (
          <div
            key={idx}
            className={`flex h-6 w-6 items-center justify-center rounded border ${
              idx >= 1 && idx <= 4
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-700/80 bg-slate-800/60 text-slate-400'
            }`}
          >
            {ch}
          </div>
        ))}
      </div>
      <div className="flex gap-1 pl-7">
        {patChars.map((ch, idx) => (
          <div
            key={idx}
            className={`flex h-6 w-6 items-center justify-center rounded border ${
              idx < 3
                ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-200'
                : 'border-amber-400/60 bg-amber-400/20 text-amber-200'
            }`}
          >
            {ch}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HomeScreen({
  progress,
  onSelectLearn,
  onSelectQuiz,
}: HomeScreenProps) {
  const totalScore = ALGORITHM_ORDER.reduce(
    (sum, id) => sum + (progress.bestScores[id] ?? 0),
    0
  );
  const completedCount = ALGORITHM_ORDER.filter((id) => progress.completed[id]).length;
  const maxTotalScore = ALGORITHM_ORDER.length * 50;
  const progressPercent = Math.round((totalScore / maxTotalScore) * 100);

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-14">
      {/* Hero Section */}
      <section className="flex flex-col gap-6 border-b border-slate-800/80 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-medium text-sky-400">
            Interactive Algorithm Studio
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
            See how core algorithms think, step by step.
          </h1>
          <p className="text-base leading-relaxed text-slate-400">
            Explore time and space complexity curves, step through synchronized C code alongside animated array and pattern transitions, and test your mastery with 5-question checkpoints.
          </p>
        </div>

        {/* Clean Total Score Summary Block */}
        <div className="w-full max-w-xs shrink-0 rounded-xl border border-slate-800 bg-[#111827] p-5">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-slate-400">Total Score</span>
            <span className="font-mono text-2xl font-bold text-slate-50 tabular-nums">
              {totalScore}
              <span className="text-sm font-normal text-slate-500"> / {maxTotalScore}</span>
            </span>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-sky-400"
            />
          </div>
          <p className="mt-2.5 text-xs text-slate-400 tabular-nums">
            {completedCount} of {ALGORITHM_ORDER.length} algorithms quizzed · +10 pts per correct answer
          </p>
        </div>
      </section>

      {/* Six Algorithm Cards */}
      <section aria-label="Algorithms" className="pt-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ALGORITHM_ORDER.map((id, index) => {
            const meta = ALGORITHMS_META[id];
            const bestScore = progress.bestScores[id];
            const isCompleted = progress.completed[id];

            return (
              <motion.article
                key={id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#111827] p-6 transition-colors hover:border-slate-700"
              >
                <div className="space-y-4">
                  <CardPreview id={id} />

                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>
                      {meta.category} <span aria-hidden="true">·</span>{' '}
                      <span className="font-mono text-slate-300">{meta.complexity.average}</span>
                    </span>
                    {isCompleted && (
                      <span className="inline-flex items-center gap-1 font-medium text-emerald-400 whitespace-nowrap">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Done
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-display text-xl font-bold text-slate-50">
                      {meta.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-400">
                      {meta.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4 pt-4 border-t border-slate-800/80">
                  <div className="flex items-center justify-between text-xs tabular-nums">
                    <span className="text-slate-400">Quiz Score</span>
                    <span className="font-mono font-medium text-slate-200">
                      {bestScore !== null ? `${bestScore} / 50 pts` : 'Not attempted'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectLearn(id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap cursor-pointer"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      <span>{isCompleted ? 'Review' : 'Learn'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectQuiz(id)}
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3.5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap cursor-pointer"
                    >
                      <HelpCircle className="h-4 w-4 text-sky-400" />
                      <span>Quiz</span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
