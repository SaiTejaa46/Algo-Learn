import { motion } from 'motion/react';
import { FibonacciStep } from '../types/algorithm';

interface FibonacciVisualizerProps {
  step: FibonacciStep;
}

export function FibonacciVisualizer({ step }: FibonacciVisualizerProps) {
  const {
    items,
    target,
    fibM,
    fibMMm1,
    fibMMm2,
    offset,
    upperBound,
    probeIndex,
    foundIndex,
    status,
  } = step;

  const maxValue = Math.max(...items.map((item) => item.value), 1);

  return (
    <div className="flex flex-col rounded-xl border border-slate-800 bg-[#070B14] overflow-hidden">
      {/* Stage Header & Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-[#0D1322] px-4 py-3">
        <span className="text-xs font-semibold text-slate-200">
          {step.phaseLabel} · Target: <span className="font-mono text-sky-400">{target}</span>
        </span>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" aria-hidden="true" />
            <span>Probe</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-purple-500" aria-hidden="true" />
            <span>Shift Window</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" aria-hidden="true" />
            <span>Found</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-slate-700" aria-hidden="true" />
            <span>Eliminated</span>
          </span>
        </div>
      </div>

      {/* Sorted Array Bars */}
      <div className="px-4 pt-7 pb-5 sm:px-6">
        <div
          className="relative flex h-[230px] items-end justify-center gap-1.5 sm:gap-2.5"
          role="img"
          aria-label={`Fibonacci search sorted array: ${items.map((i) => i.value).join(', ')}`}
        >
          {items.map((item, idx) => {
            const isEliminated = idx <= offset || idx > upperBound;
            const isProbe = probeIndex === idx;
            const isFound = foundIndex === idx;

            let barColor = 'linear-gradient(180deg, #38BDF8 0%, #0284C7 100%)';
            let ringClass = 'ring-sky-400/30';
            let labelColor = 'text-sky-100';
            let tag = '';

            if (isFound) {
              barColor = 'linear-gradient(180deg, #34D399 0%, #059669 100%)';
              ringClass = 'ring-emerald-300/80 shadow-[0_0_20px_rgba(16,185,129,0.38)]';
              labelColor = 'text-emerald-50';
              tag = 'FOUND';
            } else if (isProbe && status === 'comparing') {
              barColor = 'linear-gradient(180deg, #FDE047 0%, #EAB308 100%)';
              ringClass = 'ring-amber-300/80 shadow-[0_0_18px_rgba(250,204,21,0.3)]';
              labelColor = 'text-slate-950';
              tag = 'PROBE';
            } else if (isProbe && (status === 'move-right' || status === 'move-left')) {
              barColor = 'linear-gradient(180deg, #C084FC 0%, #9333EA 100%)';
              ringClass = 'ring-purple-400/70';
              labelColor = 'text-purple-100';
              tag = status === 'move-right' ? 'RIGHT' : 'LEFT';
            } else if (status === 'not-found') {
              barColor = 'linear-gradient(180deg, #FB7185 0%, #E11D48 100%)';
              ringClass = 'ring-rose-500/40';
              labelColor = 'text-rose-100';
            }

            const heightPercent = Math.max(20, Math.round((item.value / maxValue) * 86));
            const liftY = isProbe || isFound ? -8 : 0;

            return (
              <div
                key={item.id}
                className="flex flex-1 max-w-[58px] flex-col items-center justify-end h-full"
              >
                <div className="h-5 flex items-center justify-center mb-1">
                  {tag && (
                    <span className="font-mono text-[10px] font-bold tracking-wider text-slate-200">
                      {tag}
                    </span>
                  )}
                </div>

                <motion.div
                  animate={{
                    y: liftY,
                    opacity: isEliminated && !isFound && status !== 'not-found' ? 0.25 : 1,
                  }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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
              </div>
            );
          })}
        </div>

        {/* Indices */}
        <div className="mt-2 flex justify-center gap-1.5 sm:gap-2.5">
          {items.map((item, idx) => (
            <div
              key={`f-idx-${item.id}`}
              className="flex flex-1 max-w-[58px] flex-col items-center"
            >
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  probeIndex === idx ? 'font-bold text-amber-300' : 'text-slate-500'
                }`}
              >
                {idx}
              </span>
            </div>
          ))}
        </div>

        {/* Live Fibonacci Numbers State Bar */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-800/80 pt-4 sm:grid-cols-5 font-mono text-xs tabular-nums">
          <div className="rounded-lg border border-slate-800 bg-[#0B101D] px-3 py-2">
            <span className="block text-[10px] text-slate-500">fibMMm2</span>
            <strong className="text-slate-100">{fibMMm2}</strong>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0B101D] px-3 py-2">
            <span className="block text-[10px] text-slate-500">fibMMm1</span>
            <strong className="text-slate-100">{fibMMm1}</strong>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0B101D] px-3 py-2">
            <span className="block text-[10px] text-slate-500">fibM</span>
            <strong className="text-sky-400">{fibM}</strong>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0B101D] px-3 py-2">
            <span className="block text-[10px] text-slate-500">offset</span>
            <strong className="text-purple-300">{offset}</strong>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0B101D] px-3 py-2 col-span-2 sm:col-span-1">
            <span className="block text-[10px] text-slate-500">probe i</span>
            <strong className="text-amber-300">{probeIndex ?? '—'}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
