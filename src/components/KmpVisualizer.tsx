import { motion } from 'motion/react';
import { KmpStep } from '../types/algorithm';

interface KmpVisualizerProps {
  step: KmpStep;
}

const CELL_WIDTH = 40;
const CELL_GAP = 6;
const CELL_STRIDE = CELL_WIDTH + CELL_GAP;

export function KmpVisualizer({ step }: KmpVisualizerProps) {
  const {
    phase,
    text,
    pattern,
    lps,
    patternIndex,
    textIndex,
    lpsLen,
    activeLpsIndex,
    patternOffset,
    status,
    matchesFound,
    matchedPatternCount,
  } = step;

  const textChars = text.split('');
  const patternChars = pattern.split('');
  const isSearchPhase = phase === 'search' || phase === 'done';

  // Helper to check if a text character is part of a found match
  const isPartOfFoundMatch = (idx: number) =>
    matchesFound.some((start) => idx >= start && idx < start + pattern.length);

  return (
    <div className="flex flex-col rounded-xl border border-slate-800 bg-[#070B14] overflow-hidden">
      {/* Stage Header & Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-[#0D1322] px-4 py-3">
        <span className="text-xs font-semibold text-slate-200">
          {step.phaseLabel}
        </span>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" aria-hidden="true" />
            <span>Comparing</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" aria-hidden="true" />
            <span>Match</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" aria-hidden="true" />
            <span>Mismatch</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-purple-500" aria-hidden="true" />
            <span>LPS Lookup</span>
          </span>
        </div>
      </div>

      {/* Main Visualization Area */}
      <div className="space-y-6 p-4 sm:p-6">
        {/* Text + Sliding Pattern Track */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium text-slate-300">
              Text &amp; Sliding Pattern
            </span>
            <span className="font-mono tabular-nums">
              {isSearchPhase
                ? `i = ${textIndex}, j = ${patternIndex}, offset = ${patternOffset}`
                : 'Waiting for LPS table...'}
            </span>
          </div>

          <div className="algo-scroll overflow-x-auto rounded-lg border border-slate-800/80 bg-[#0B101D] p-4">
            <div
              className="space-y-2"
              style={{ minWidth: `${Math.max(textChars.length, patternOffset + patternChars.length) * CELL_STRIDE}px` }}
            >
              {/* Text Indices */}
              <div className="flex" style={{ gap: `${CELL_GAP}px` }}>
                {textChars.map((_, idx) => (
                  <div
                    key={`t-idx-${idx}`}
                    style={{ width: `${CELL_WIDTH}px` }}
                    className={`text-center font-mono text-[10px] tabular-nums ${
                      isSearchPhase && idx === textIndex
                        ? 'font-bold text-amber-300'
                        : 'text-slate-600'
                    }`}
                  >
                    {idx}
                  </div>
                ))}
              </div>

              {/* Text Character Boxes */}
              <div className="flex" style={{ gap: `${CELL_GAP}px` }}>
                {textChars.map((ch, idx) => {
                  const isCurrentText = isSearchPhase && phase === 'search' && idx === textIndex;
                  const isInCurrentMatchedPrefix =
                    isSearchPhase &&
                    idx >= patternOffset &&
                    idx < patternOffset + matchedPatternCount;
                  const isFoundCell = isPartOfFoundMatch(idx);

                  let boxStyle =
                    'border-slate-700/80 bg-slate-900/90 text-slate-200';
                  if (isCurrentText && status === 'comparing') {
                    boxStyle =
                      'border-amber-400 bg-amber-400/20 text-amber-100 ring-1 ring-amber-400/50';
                  } else if (isCurrentText && status === 'mismatch') {
                    boxStyle =
                      'border-rose-500 bg-rose-500/20 text-rose-100 ring-1 ring-rose-500/50';
                  } else if (isCurrentText && (status === 'match' || status === 'found')) {
                    boxStyle =
                      'border-emerald-400 bg-emerald-500/25 text-emerald-100 ring-1 ring-emerald-400/50';
                  } else if (isInCurrentMatchedPrefix || isFoundCell) {
                    boxStyle =
                      'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                  }

                  return (
                    <div
                      key={`t-char-${idx}`}
                      style={{ width: `${CELL_WIDTH}px`, height: '42px' }}
                      className={`flex shrink-0 items-center justify-center rounded-lg border font-mono text-sm font-bold transition-colors duration-200 ${boxStyle}`}
                    >
                      {ch}
                    </div>
                  );
                })}
              </div>

              {/* Sliding Pattern Row */}
              <motion.div
                animate={{
                  x: patternOffset * CELL_STRIDE,
                  opacity: isSearchPhase ? 1 : 0.35,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex pt-1"
                style={{ gap: `${CELL_GAP}px` }}
              >
                {patternChars.map((ch, idx) => {
                  const isCurrentPat = isSearchPhase && phase === 'search' && idx === patternIndex;
                  const isMatchedPrefix =
                    isSearchPhase && idx < matchedPatternCount;

                  let patStyle =
                    'border-slate-700/80 bg-slate-800/80 text-slate-300';
                  if (isCurrentPat && status === 'comparing') {
                    patStyle =
                      'border-amber-400 bg-amber-400/25 text-amber-100 ring-1 ring-amber-400/60';
                  } else if (isCurrentPat && status === 'mismatch') {
                    patStyle =
                      'border-rose-500 bg-rose-500/25 text-rose-100 ring-1 ring-rose-500/60';
                  } else if (
                    (isCurrentPat && (status === 'match' || status === 'found')) ||
                    isMatchedPrefix
                  ) {
                    patStyle =
                      'border-emerald-400 bg-emerald-500/25 text-emerald-100';
                  }

                  return (
                    <div
                      key={`p-char-${idx}`}
                      className="flex flex-col items-center gap-1"
                    >
                      <div
                        style={{ width: `${CELL_WIDTH}px`, height: '42px' }}
                        className={`flex shrink-0 items-center justify-center rounded-lg border font-mono text-sm font-bold transition-colors duration-200 ${patStyle}`}
                      >
                        {ch}
                      </div>
                      <span className="font-mono text-[10px] text-slate-500 tabular-nums">
                        {isCurrentPat ? `j=${idx}` : idx}
                      </span>
                    </div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>

        {/* LPS (Failure) Table Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium text-slate-300">
              LPS (Longest Prefix Suffix) Table
            </span>
            <span className="font-mono tabular-nums">
              {phase === 'lps'
                ? `i = ${patternIndex}, len = ${lpsLen}`
                : 'Table ready'}
            </span>
          </div>

          <div className="algo-scroll overflow-x-auto rounded-lg border border-slate-800/80 bg-[#0B101D] p-4">
            <div className="inline-flex flex-col gap-1.5">
              {/* Pattern Row in LPS */}
              <div className="flex items-center" style={{ gap: `${CELL_GAP}px` }}>
                <span className="w-12 shrink-0 font-mono text-[11px] text-slate-500">
                  pat
                </span>
                {patternChars.map((ch, idx) => {
                  const isLpsCompare =
                    phase === 'lps' && (idx === patternIndex || idx === lpsLen);
                  let cls = 'border-slate-800 bg-slate-900 text-slate-300';
                  if (isLpsCompare && status === 'comparing') {
                    cls = 'border-amber-400 bg-amber-400/20 text-amber-100';
                  } else if (isLpsCompare && status === 'match') {
                    cls = 'border-emerald-400 bg-emerald-500/20 text-emerald-100';
                  } else if (isLpsCompare && status === 'mismatch') {
                    cls = 'border-rose-500 bg-rose-500/20 text-rose-100';
                  }
                  return (
                    <div
                      key={`lps-pat-${idx}`}
                      style={{ width: `${CELL_WIDTH}px`, height: '34px' }}
                      className={`flex shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-colors ${cls}`}
                    >
                      {ch}
                    </div>
                  );
                })}
              </div>

              {/* LPS Values Row */}
              <div className="flex items-center" style={{ gap: `${CELL_GAP}px` }}>
                <span className="w-12 shrink-0 font-mono text-[11px] text-slate-500">
                  lps
                </span>
                {lps.map((val, idx) => {
                  const isActiveCell = activeLpsIndex === idx;
                  const isFilled = val !== null;
                  let cellStyle = 'border-slate-800 bg-slate-900/50 text-slate-600';
                  if (isActiveCell) {
                    cellStyle =
                      'border-purple-400 bg-purple-500/25 text-purple-100 ring-1 ring-purple-400/60';
                  } else if (isFilled) {
                    cellStyle = 'border-slate-700 bg-slate-800/80 text-sky-300';
                  }

                  return (
                    <motion.div
                      key={`lps-val-${idx}`}
                      animate={{ scale: isActiveCell ? 1.06 : 1 }}
                      transition={{ duration: 0.2 }}
                      style={{ width: `${CELL_WIDTH}px`, height: '36px' }}
                      className={`flex shrink-0 items-center justify-center rounded-md border font-mono text-sm font-bold tabular-nums transition-colors ${cellStyle}`}
                    >
                      {val !== null ? val : '—'}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Matches Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-3 text-xs font-mono tabular-nums text-slate-400">
          <span>
            Matches found:{' '}
            <strong className="text-emerald-400">
              {matchesFound.length > 0
                ? matchesFound.map((m) => `index ${m}`).join(', ')
                : 'None yet'}
            </strong>
          </span>
          <span>
            Text length: {text.length} · Pattern length: {pattern.length}
          </span>
        </div>
      </div>
    </div>
  );
}
