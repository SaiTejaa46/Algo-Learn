import { motion } from 'motion/react';
import { AlgorithmId, SortStep } from '../types/algorithm';

interface SortVisualizerProps {
  algorithmId: AlgorithmId;
  step: SortStep;
}

export function SortVisualizer({ algorithmId, step }: SortVisualizerProps) {
  const {
    items,
    comparingIndices,
    swappingIndices,
    pivotIndex,
    sortedIndices,
    activeRange,
    leftRange,
    rightRange,
    midIndex,
    pointers,
  } = step;

  const maxValue = Math.max(...items.map((item) => item.value), 1);
  const isMergeSort = algorithmId === 'merge-sort';

  return (
    <div className="flex flex-col rounded-xl border border-slate-800 bg-[#070B14] overflow-hidden">
      {/* Stage Top Bar: Phase & Dual-Coded Color Legend */}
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
            <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" aria-hidden="true" />
            <span>{isMergeSort ? 'Moving' : 'Swapping'}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-purple-500" aria-hidden="true" />
            <span>{isMergeSort ? 'Midpoint' : 'Pivot'}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" aria-hidden="true" />
            <span>Sorted</span>
          </span>
        </div>
      </div>

      {/* Main Bar Stage */}
      <div className="px-4 pt-8 pb-5 sm:px-6">
        <div
          className="relative flex h-[260px] items-end justify-center gap-2 sm:gap-3"
          role="img"
          aria-label={`Array visualization: ${items.map((i) => i.value).join(', ')}`}
        >
          {items.map((item, idx) => {
            const isSwapping = swappingIndices.includes(idx);
            const isComparing = comparingIndices.includes(idx);
            const isPivot = pivotIndex === idx;
            const isSorted = sortedIndices.includes(idx);
            const inActiveRange =
              activeRange !== null && idx >= activeRange[0] && idx <= activeRange[1];

            let barColor = 'linear-gradient(180deg, #38BDF8 0%, #0284C7 100%)';
            let ringClass = 'ring-sky-400/30';
            let labelColor = 'text-sky-100';
            let stateTag = '';

            if (isSwapping) {
              barColor = 'linear-gradient(180deg, #FB7185 0%, #E11D48 100%)';
              ringClass = 'ring-rose-400/70 shadow-[0_0_20px_rgba(244,63,94,0.32)]';
              labelColor = 'text-rose-100';
              stateTag = isMergeSort ? 'MOVE' : 'SWAP';
            } else if (isPivot) {
              barColor = 'linear-gradient(180deg, #C084FC 0%, #9333EA 100%)';
              ringClass = 'ring-purple-400/70 shadow-[0_0_20px_rgba(168,85,247,0.32)]';
              labelColor = 'text-purple-100';
              stateTag = isMergeSort ? 'MID' : 'PIVOT';
            } else if (isComparing) {
              barColor = 'linear-gradient(180deg, #FDE047 0%, #EAB308 100%)';
              ringClass = 'ring-amber-300/70 shadow-[0_0_18px_rgba(250,204,21,0.28)]';
              labelColor = 'text-slate-950';
              stateTag = 'CMP';
            } else if (isSorted) {
              barColor = 'linear-gradient(180deg, #34D399 0%, #059669 100%)';
              ringClass = 'ring-emerald-400/50';
              labelColor = 'text-emerald-50';
            }

            const heightPercent = Math.max(18, Math.round((item.value / maxValue) * 86));
            const liftY = isSwapping ? -10 : isComparing ? -6 : isPivot ? -4 : 0;

            return (
              <motion.div
                key={item.id}
                layout
                transition={{
                  layout: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                }}
                className="flex flex-1 max-w-[64px] flex-col items-center justify-end h-full"
              >
                {/* State mini-tag above bar for non-hue accessibility */}
                <div className="h-5 flex items-center justify-center mb-1">
                  {stateTag && (
                    <span className="font-mono text-[10px] font-bold tracking-wider text-slate-300">
                      {stateTag}
                    </span>
                  )}
                </div>

                {/* Animated Rounded Bar */}
                <motion.div
                  animate={{
                    y: liftY,
                    opacity: activeRange === null || inActiveRange || isSorted ? 1 : 0.42,
                  }}
                  transition={{
                    duration: 0.32,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    height: `${heightPercent}%`,
                    background: barColor,
                  }}
                  className={`relative flex w-full items-start justify-center rounded-t-xl rounded-b-md pt-2 ring-1 transition-shadow duration-300 ${ringClass}`}
                >
                  <span className={`font-mono text-xs sm:text-sm font-bold tabular-nums ${labelColor}`}>
                    {item.value}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Index & Pointer Track */}
        <div className="mt-2.5 flex justify-center gap-2 sm:gap-3">
          {items.map((item, idx) => {
            const isLeftSplit =
              leftRange !== null && idx >= leftRange[0] && idx <= leftRange[1];
            const isRightSplit =
              rightRange !== null && idx >= rightRange[0] && idx <= rightRange[1];
            const isMid = midIndex === idx;

            const activePointers: string[] = [];
            if (pointers.i === idx) activePointers.push('i');
            if (pointers.j === idx) activePointers.push('j');
            if (pointers.k === idx) activePointers.push('k');

            return (
              <div
                key={`idx-${item.id}`}
                className="flex flex-1 max-w-[64px] flex-col items-center gap-1"
              >
                {/* Subarray split bar for Merge Sort */}
                <div
                  className={`h-1 w-full rounded-full transition-colors duration-200 ${
                    isLeftSplit
                      ? 'bg-sky-400/80'
                      : isRightSplit
                      ? 'bg-purple-400/80'
                      : activeRange !== null &&
                        idx >= activeRange[0] &&
                        idx <= activeRange[1]
                      ? 'bg-slate-600'
                      : 'bg-transparent'
                  }`}
                />
                <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                  {idx}
                </span>
                <div className="h-4 flex items-center justify-center gap-1">
                  {activePointers.map((ptr) => (
                    <span
                      key={ptr}
                      className="font-mono text-[11px] font-bold text-amber-300"
                    >
                      {ptr}
                    </span>
                  ))}
                  {isMid && activePointers.length === 0 && (
                    <span className="font-mono text-[10px] font-semibold text-purple-300">
                      mid
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Range Footer */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-3 text-xs text-slate-400 font-mono tabular-nums">
          <span>
            {activeRange
              ? `Active range: [${activeRange[0]}..${activeRange[1]}]`
              : 'All elements sorted'}
          </span>
          {leftRange && rightRange && (
            <span>
              Left [{leftRange[0]}..{leftRange[1]}] · Right [{rightRange[0]}..{rightRange[1]}]
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
