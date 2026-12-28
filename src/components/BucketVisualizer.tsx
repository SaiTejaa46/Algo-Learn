import { motion } from 'motion/react';
import { BucketSortStep } from '../types/algorithm';

interface BucketVisualizerProps {
  step: BucketSortStep;
}

export function BucketVisualizer({ step }: BucketVisualizerProps) {
  const {
    items,
    bucketRanges,
    buckets,
    activeArrayIndex,
    activeBucketIndex,
    comparingInBucket,
    sortedBucketIndices,
    sortedArrayIndices,
    phase,
  } = step;

  const maxValue = Math.max(...items.map((item) => item.value), 1);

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
            <span>Scattering / Comparing</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-purple-500" aria-hidden="true" />
            <span>Active Bucket</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" aria-hidden="true" />
            <span>Sorted</span>
          </span>
        </div>
      </div>

      <div className="px-4 pt-6 pb-5 sm:px-6 space-y-5">
        {/* Main Array Bars */}
        <div
          className="relative flex h-[195px] items-end justify-center gap-2 sm:gap-2.5"
          role="img"
          aria-label={`Bucket Sort array: ${items.map((i) => i.value).join(', ')}`}
        >
          {items.map((item, idx) => {
            const isActive = activeArrayIndex === idx;
            const isSorted = sortedArrayIndices.includes(idx);

            let barColor = 'linear-gradient(180deg, #38BDF8 0%, #0284C7 100%)';
            let ringClass = 'ring-sky-400/30';
            let labelColor = 'text-sky-100';

            if (isActive && phase === 'scatter') {
              barColor = 'linear-gradient(180deg, #FDE047 0%, #EAB308 100%)';
              ringClass = 'ring-amber-300/70 shadow-[0_0_18px_rgba(250,204,21,0.28)]';
              labelColor = 'text-slate-950';
            } else if (isActive && phase === 'gather') {
              barColor = 'linear-gradient(180deg, #34D399 0%, #059669 100%)';
              ringClass = 'ring-emerald-300/80 shadow-[0_0_18px_rgba(16,185,129,0.32)]';
              labelColor = 'text-emerald-50';
            } else if (isSorted) {
              barColor = 'linear-gradient(180deg, #34D399 0%, #059669 100%)';
              ringClass = 'ring-emerald-400/50';
              labelColor = 'text-emerald-50';
            }

            const heightPercent = Math.max(20, Math.round((item.value / maxValue) * 86));
            const liftY = isActive ? -8 : 0;

            return (
              <motion.div
                key={item.id}
                layout
                transition={{ layout: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
                className="flex flex-1 max-w-[56px] flex-col items-center justify-end h-full"
              >
                <motion.div
                  animate={{ y: liftY }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    height: `${heightPercent}%`,
                    background: barColor,
                  }}
                  className={`flex w-full items-start justify-center rounded-t-xl rounded-b-md pt-2 ring-1 transition-shadow duration-300 ${ringClass}`}
                >
                  <span className={`font-mono text-xs font-bold tabular-nums ${labelColor}`}>
                    {item.value}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* 5 Range Buckets */}
        <div className="space-y-2 border-t border-slate-800/80 pt-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium text-slate-300">
              Range Buckets (Scatter → Insertion Sort → Gather)
            </span>
            <span className="font-mono tabular-nums">5 buckets</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {buckets.map((bucketItems, bIdx) => {
              const isActiveBucket = activeBucketIndex === bIdx;
              const isBucketSorted = sortedBucketIndices.includes(bIdx);

              return (
                <div
                  key={bIdx}
                  className={`flex flex-col rounded-lg border p-3 min-h-[104px] transition-colors ${
                    isActiveBucket
                      ? 'border-purple-400/80 bg-purple-500/15'
                      : isBucketSorted
                      ? 'border-emerald-500/40 bg-emerald-500/5'
                      : 'border-slate-800 bg-[#0B101D]'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-1.5 text-[11px] font-mono tabular-nums">
                    <span className="font-semibold text-slate-300">
                      B{bIdx}
                    </span>
                    <span className="text-slate-500">{bucketRanges[bIdx]}</span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {bucketItems.length === 0 ? (
                      <span className="font-mono text-[11px] text-slate-600">
                        empty
                      </span>
                    ) : (
                      bucketItems.map((bItem, pos) => {
                        const isComparingItem =
                          isActiveBucket &&
                          comparingInBucket !== null &&
                          (comparingInBucket[0] === pos ||
                            comparingInBucket[1] === pos);

                        return (
                          <motion.span
                            key={bItem.id}
                            layout
                            transition={{ duration: 0.25 }}
                            className={`rounded-md border px-2 py-1 font-mono text-xs font-bold tabular-nums ${
                              isComparingItem
                                ? 'border-amber-400 bg-amber-400/20 text-amber-100'
                                : isBucketSorted
                                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200'
                                : 'border-slate-700 bg-slate-800 text-slate-100'
                            }`}
                          >
                            {bItem.value}
                          </motion.span>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
