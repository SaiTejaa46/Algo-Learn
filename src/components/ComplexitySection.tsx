import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { AlgorithmMeta } from '../types/algorithm';

interface ComplexitySectionProps {
  meta: AlgorithmMeta;
}

type ScenarioKey = 'best' | 'average' | 'worst';

const CHART_WIDTH = 560;
const CHART_HEIGHT = 230;
const PAD_LEFT = 52;
const PAD_RIGHT = 20;
const PAD_TOP = 18;
const PAD_BOTTOM = 34;

const MIN_N = 8;
const MAX_N = 128;

export function ComplexitySection({ meta }: ComplexitySectionProps) {
  const [inputN, setInputN] = useState<number>(48);
  const [focusedScenario, setFocusedScenario] = useState<ScenarioKey | 'all'>('all');

  const { complexityGuide, complexity } = meta;
  const scenarios = complexityGuide.scenarios;

  const samplePoints = useMemo(() => {
    const pts: number[] = [];
    for (let n = MIN_N; n <= MAX_N; n += 8) {
      pts.push(n);
    }
    return pts;
  }, []);

  const maxY = useMemo(() => {
    const allVals = samplePoints.flatMap((n) => [
      scenarios.best.opsAt(n),
      scenarios.average.opsAt(n),
      scenarios.worst.opsAt(n),
    ]);
    return Math.max(...allVals, 10);
  }, [samplePoints, scenarios]);

  const plotW = CHART_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotH = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;

  const xForN = (n: number) =>
    PAD_LEFT + ((n - MIN_N) / (MAX_N - MIN_N)) * plotW;

  const yForOps = (ops: number) =>
    PAD_TOP + plotH - (ops / maxY) * plotH;

  const buildPath = (opsFn: (n: number) => number) =>
    samplePoints
      .map((n, idx) => {
        const x = xForN(n).toFixed(1);
        const y = yForOps(opsFn(n)).toFixed(1);
        return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ');

  const bestOpsAtN = scenarios.best.opsAt(inputN);
  const avgOpsAtN = scenarios.average.opsAt(inputN);
  const worstOpsAtN = scenarios.worst.opsAt(inputN);
  const spaceUnitsAtN = complexityGuide.spaceAt(inputN);
  const spaceRatioPct = Math.min(100, Math.max(4, Math.round((spaceUnitsAtN / inputN) * 100)));

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    value: Math.round(maxY * t),
    y: PAD_TOP + plotH - t * plotH,
  }));

  const xTicks = [8, 32, 64, 96, 128];

  return (
    <section
      aria-label="Time and Space Complexity Visualization"
      className="mt-6 rounded-xl border border-slate-800 bg-[#111827] p-5 sm:p-6 space-y-6"
    >
      {/* Section Header + Input Size Slider */}
      <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="font-display text-lg font-bold text-slate-50 sm:text-xl">
            Time &amp; Space Complexity Analysis
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            {complexityGuide.bigOPlainEnglish}
          </p>
        </div>

        <div className="flex flex-col gap-2 rounded-lg border border-slate-800 bg-[#090D16] px-4 py-3 shrink-0 md:min-w-[260px]">
          <div className="flex items-center justify-between text-xs font-mono tabular-nums">
            <label htmlFor="complexity-n-slider" className="text-slate-300 font-medium">
              Input Size (n)
            </label>
            <span className="font-bold text-sky-400">{inputN} items</span>
          </div>
          <input
            id="complexity-n-slider"
            type="range"
            min={MIN_N}
            max={MAX_N}
            step={4}
            value={inputN}
            onChange={(e) => setInputN(Number(e.target.value))}
            className="h-1.5 w-full accent-sky-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Chart + Scenarios Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Operations vs Input Size SVG Plot */}
        <div className="lg:col-span-7 rounded-xl border border-slate-800/90 bg-[#070B14] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-300">
              Operations vs. Input Size (n)
            </span>

            {/* Scenario Focus Filter */}
            <div
              role="group"
              aria-label="Highlight complexity curve"
              className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0D1322] p-0.5 text-xs"
            >
              {(['all', 'best', 'average', 'worst'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFocusedScenario(key)}
                  className={`rounded-md px-2.5 py-1 font-medium capitalize transition-colors cursor-pointer whitespace-nowrap ${
                    focusedScenario === key
                      ? 'bg-slate-800 text-slate-50'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
              className="w-full h-auto min-w-[360px]"
              role="img"
              aria-label={`Operations chart for ${meta.title} showing Best, Average, and Worst case growth`}
            >
              {/* Horizontal Grid Lines & Y-Axis Ticks */}
              {yTicks.map((tick, i) => (
                <g key={i}>
                  <line
                    x1={PAD_LEFT}
                    y1={tick.y}
                    x2={CHART_WIDTH - PAD_RIGHT}
                    y2={tick.y}
                    stroke="#1E293B"
                    strokeDasharray={i === 0 ? undefined : '3 3'}
                    strokeWidth={1}
                  />
                  <text
                    x={PAD_LEFT - 8}
                    y={tick.y + 3.5}
                    textAnchor="end"
                    className="fill-slate-500 font-mono text-[10px]"
                  >
                    {tick.value >= 1000
                      ? `${(tick.value / 1000).toFixed(1)}k`
                      : tick.value}
                  </text>
                </g>
              ))}

              {/* X-Axis Ticks */}
              {xTicks.map((tickN) => (
                <g key={tickN}>
                  <line
                    x1={xForN(tickN)}
                    y1={PAD_TOP + plotH}
                    x2={xForN(tickN)}
                    y2={PAD_TOP + plotH + 4}
                    stroke="#334155"
                    strokeWidth={1}
                  />
                  <text
                    x={xForN(tickN)}
                    y={CHART_HEIGHT - 10}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono text-[10px]"
                  >
                    n={tickN}
                  </text>
                </g>
              ))}

              {/* Selected n Vertical Cursor */}
              <line
                x1={xForN(inputN)}
                y1={PAD_TOP}
                x2={xForN(inputN)}
                y2={PAD_TOP + plotH}
                stroke="#475569"
                strokeDasharray="4 3"
                strokeWidth={1.25}
              />

              {/* Complexity Curves: Worst, Average, Best */}
              {(['worst', 'average', 'best'] as ScenarioKey[]).map((key) => {
                const sc = scenarios[key];
                const isDimmed =
                  focusedScenario !== 'all' && focusedScenario !== key;
                const opsVal = sc.opsAt(inputN);
                return (
                  <g
                    key={key}
                    style={{
                      opacity: isDimmed ? 0.2 : 1,
                      transition: 'opacity 200ms ease',
                    }}
                  >
                    <path
                      d={buildPath(sc.opsAt)}
                      fill="none"
                      stroke={sc.color}
                      strokeWidth={focusedScenario === key ? 3 : 2.25}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={key === 'average' ? '6 3' : undefined}
                    />
                    <circle
                      cx={xForN(inputN)}
                      cy={yForOps(opsVal)}
                      r={4.5}
                      fill={sc.color}
                      stroke="#070B14"
                      strokeWidth={2}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Chart Legend */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-3 text-xs text-slate-300 font-mono tabular-nums">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span>Best ({complexity.best}): {bestOpsAtN.toLocaleString()} ops</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
              <span>Avg ({complexity.average}): {avgOpsAtN.toLocaleString()} ops</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span>Worst ({complexity.worst}): {worstOpsAtN.toLocaleString()} ops</span>
            </span>
          </div>
        </div>

        {/* Right: Scenario Cards + Visual Auxiliary Space Meter */}
        <div className="lg:col-span-5 space-y-4">
          {/* Best / Average / Worst Scenario Breakdown */}
          <div className="space-y-2.5">
            {([
              { key: 'best' as ScenarioKey, ops: bestOpsAtN, timeStr: complexity.best },
              { key: 'average' as ScenarioKey, ops: avgOpsAtN, timeStr: complexity.average },
              { key: 'worst' as ScenarioKey, ops: worstOpsAtN, timeStr: complexity.worst },
            ]).map(({ key, ops, timeStr }) => {
              const sc = scenarios[key];
              return (
                <div
                  key={key}
                  onMouseEnter={() => setFocusedScenario(key)}
                  onMouseLeave={() => setFocusedScenario('all')}
                  className="rounded-lg border border-slate-800 bg-[#0B101D] px-4 py-3 transition-colors hover:border-slate-700"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200">
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: sc.color }}
                      />
                      <span>{sc.label}</span>
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-100 tabular-nums">
                      {timeStr} · ~{ops.toLocaleString()} ops
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {sc.plainEnglish}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Visual Auxiliary Space Complexity Meter */}
          <div className="rounded-lg border border-slate-800 bg-[#0B101D] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-200">
                Auxiliary Space Complexity
              </span>
              <span className="font-mono text-xs font-bold text-purple-300 tabular-nums">
                {complexity.space} ({spaceUnitsAtN} extra units at n={inputN})
              </span>
            </div>

            {/* Visual Memory Footprint Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                <span>{complexityGuide.spaceFormulaLabel}</span>
                <span>{spaceRatioPct}% of n</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  animate={{ width: `${spaceRatioPct}%` }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-purple-500"
                />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-400">
              {complexityGuide.spacePlainEnglish}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
