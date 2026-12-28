import { CheckCircle2 } from 'lucide-react';
import { ALGORITHM_ORDER, ALGORITHMS_META } from '../data/algorithmsMeta';
import { AlgorithmId, AppView, UserProgress } from '../types/algorithm';

interface HeaderProps {
  currentView: AppView;
  activeAlgo: AlgorithmId;
  progress: UserProgress;
  onGoHome: () => void;
  onSelectAlgo: (id: AlgorithmId) => void;
}

export function Header({
  currentView,
  activeAlgo,
  progress,
  onGoHome,
  onSelectAlgo,
}: HeaderProps) {
  const totalScore = ALGORITHM_ORDER.reduce(
    (sum, id) => sum + (progress.bestScores[id] ?? 0),
    0
  );
  const completedCount = ALGORITHM_ORDER.filter((id) => progress.completed[id]).length;
  const maxTotalScore = ALGORITHM_ORDER.length * 50;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#090D16]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single text element Brand Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-lg font-bold tracking-tight text-slate-50 transition-colors hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
        >
          AlgoLearn
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 text-[13px] font-medium"
        >
          <button
            type="button"
            onClick={onGoHome}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentView === 'home'
                ? 'border-sky-400 text-slate-50'
                : 'border-transparent text-slate-400 hover:text-slate-100'
            }`}
          >
            Overview
          </button>

          {ALGORITHM_ORDER.map((id) => {
            const meta = ALGORITHMS_META[id];
            const isActive = currentView !== 'home' && activeAlgo === id;
            const isDone = progress.completed[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectAlgo(id)}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-sky-400 text-slate-50'
                    : 'border-transparent text-slate-400 hover:text-slate-100'
                }`}
              >
                <span>{meta.shortTitle}</span>
                {isDone && (
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-emerald-400 shrink-0"
                    aria-label="Completed"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Total Score & Completion readout */}
        <div className="flex items-center gap-3 text-sm tabular-nums whitespace-nowrap shrink-0">
          <span className="hidden sm:inline text-slate-400">
            {completedCount}/{ALGORITHM_ORDER.length} Completed
          </span>
          <span className="hidden sm:inline text-slate-700" aria-hidden="true">
            ·
          </span>
          <span className="font-mono font-semibold text-sky-400">
            {totalScore} / {maxTotalScore} pts
          </span>
        </div>
      </div>
    </header>
  );
}
