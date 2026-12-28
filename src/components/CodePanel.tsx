import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface CodePanelProps {
  lines: string[];
  activeLine: number;
}

export function CodePanel({ lines, activeLine }: CodePanelProps) {
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const target = lineRefs.current[activeLine];
    if (target) {
      target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [activeLine]);

  return (
    <div className="flex flex-col rounded-xl border border-slate-800 bg-[#0D1322] overflow-hidden">
      {/* Code Header */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-800/90 bg-[#111827] px-4 py-3">
        <span className="text-xs font-semibold tracking-wide text-slate-200">
          C Implementation
        </span>
        <span className="font-mono text-xs text-sky-400 tabular-nums">
          Line {activeLine + 1} / {lines.length}
        </span>
      </div>

      {/* Line-by-line Code Listing */}
      <div className="algo-scroll max-h-[460px] overflow-auto py-3 px-2 font-mono text-[12.5px] leading-6 sm:text-[13px]">
        {lines.map((lineText, idx) => {
          const isActive = idx === activeLine;
          return (
            <div
              key={idx}
              ref={(el) => {
                lineRefs.current[idx] = el;
              }}
              className={`relative flex items-center rounded-md px-2.5 py-0.5 transition-colors duration-200 ${
                isActive ? 'text-amber-100' : 'text-slate-300/90'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-code-line"
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-md bg-amber-400/15 ring-1 ring-inset ring-amber-400/40"
                />
              )}
              <span
                className={`relative z-10 w-7 shrink-0 select-none text-right pr-3 text-xs tabular-nums ${
                  isActive ? 'font-bold text-amber-300' : 'text-slate-600'
                }`}
              >
                {idx + 1}
              </span>
              <pre className="relative z-10 whitespace-pre font-mono">
                {lineText === '' ? ' ' : lineText}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
}
