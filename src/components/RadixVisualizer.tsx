import { motion } from 'motion/react';
import { RadixStep } from '../types/algorithm';

interface RadixVisualizerProps {
  step: RadixStep;
}

export function RadixVisualizer({ step }: RadixVisualizerProps) {
  const {
    items,
    exp,
    activeIndex,
    activeDigit,
    counts,
    buckets,
    sortedIndices,
    status,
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
            <span>Counting</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" aria-hidden="true" />
            <span>Placing</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-purple-500" aria-hidden="true" />
            <span>Active Digit</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" aria-hidden="true" />
            <span>Sorted</span>
          </span>
        </div>
      </div>

      {/* Main Bars */}
      <div className="px-4 pt-6 pb-5 sm:px-6 space-y-5">
        <div
          className="relative flex h-[210px] items-end justify-center gap-2 sm:gap-3"
          role="img"
          aria-label={`Radix Sort array: ${items.map((i) => i.value).join(', ')}`}
        >
          {items.map((item, idx) => {
            const isActive = activeIndex === idx;
            const isSorted = sortedIndices.includes(idx);
            const digit = Math.floor(item.value / exp) % 10;

            let barColor = 'linear-gradient(180deg, #38BDF8 0%, #0284C7 100%)';
            let ringClass = 'ring-sky-400/30';
            let labelColor = 'text-sky-100';

            if (isActive && status === 'placing') {
              barColor = 'linear-gradient(180deg, #FB7185 0%, #E11D48 100%)';
              ringClass = 'ring-rose-400/70 shadow-[0_0_20px_rgba(244,63,94,0.32)]';
              labelColor = 'text-rose-100';
            } else if (isActive && status === 'counting') {
              barColor = 'linear-gradient(180deg, #FDE047 0%, #EAB308 100%)';
              ringClass = 'ring-amber-300/70 shadow-[0_0_18px_rgba(250,204,21,0.28)]';
              labelColor = 'text-slate-950';
            } else if (isSorted) {
              barColor = 'linear-gradient(180deg, #34D399 0%, #059669 100%)';
              ringClass = 'ring-emerald-400/50';
              labelColor = 'text-emerald-50';
            }

            const heightPercent = Math.max(20, Math.round((item.value / maxValue) * 84));
            const liftY = isActive ? -8 : 0;

            return (
              <motion.div
                key={item.id}
                layout
                transition={{ layout: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
                className="flex flex-1 max-w-[64px] flex-col items-center justify-end h-full"
              >
                {/* Extracted Digit Label */}
                <div className="h-5 flex items-center justify-center mb-1">
                  {status !== 'complete' && (
                    <span
                      className={`font-mono text-[10px] font-bold tabular-nums ${
                        isActive ? 'text-amber-300' : 'text-slate-500'
                      }`}
                    >
                      d={digit}
                    </span>
                  )}
                </div>

                <motion.div
                  animate={{ y: liftY }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    height: `${heightPercent}%`,
                    background: barColor,
                  }}
                  className={`flex w-full items-start justify-center rounded-t-xl rounded-b-md pt-2 ring-1 transition-shadow duration-300 ${ringClass}`}
                >
                  <span className={`font-mono text-xs sm:text-sm font-bold tabular-nums ${labelColor}`}>
                    {item.value}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* 10 Digit Buckets & Count Strip */}
        <div className="space-y-2 border-t border-slate-800/80 pt-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium text-slate-300">
              Digit Buckets (0–9) &amp; count[]
            </span>
            <span className="font-mono tabular-nums">
              Place exp = {exp}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
            {buckets.map((bucketItems, digitIdx) => {
              const isDigitActive = activeDigit === digitIdx;
              return (
                <div
                  key={digitIdx}
                  className={`flex flex-col justify-between rounded-lg border p-2 min-h-[76px] transition-colors ${
                    isDigitActive
                      ? 'border-purple-400/70 bg-purple-500/15'
                      : 'border-slate-800 bg-[#0B101D]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono tabular-nums border-b border-slate-800/80 pb-1">
                    <span className={isDigitActive ? 'font-bold text-purple-300' : 'text-slate-400'}>
                      [{digitIdx}]
                    </span>
                    <span className="text-sky-400 font-semibold">
                      c:{counts[digitIdx]}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-col gap-1">
                    {bucketItems.map((bItem) => (
                      <span
                        key={bItem.id}
                        className="rounded bg-slate-800/90 px-1 py-0.5 text-center font-mono text-[10px] font-semibold text-slate-200 tabular-nums"
                      >
                        {bItem.value}
                      </span>
                    ))}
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
