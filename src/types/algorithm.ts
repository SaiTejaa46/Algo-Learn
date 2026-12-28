export type AlgorithmId =
  | 'merge-sort'
  | 'quick-sort'
  | 'radix-sort'
  | 'bucket-sort'
  | 'kmp-search'
  | 'fibonacci-search';

export type AppView = 'home' | 'learn' | 'quiz';

export interface ArrayItem {
  id: string;
  value: number;
}

export interface SortStep {
  type: 'sort';
  items: ArrayItem[];
  comparingIndices: number[];
  swappingIndices: number[];
  pivotIndex: number | null;
  sortedIndices: number[];
  activeRange: [number, number] | null;
  leftRange: [number, number] | null;
  rightRange: [number, number] | null;
  midIndex: number | null;
  pointers: {
    i?: number | null;
    j?: number | null;
    k?: number | null;
  };
  caption: string;
  phaseLabel: string;
  codeLine: number;
}

export interface RadixStep {
  type: 'radix';
  items: ArrayItem[];
  exp: number;
  activeIndex: number | null;
  activeDigit: number | null;
  counts: number[];
  buckets: ArrayItem[][];
  sortedIndices: number[];
  status: 'init' | 'counting' | 'prefix' | 'placing' | 'pass-done' | 'complete';
  caption: string;
  phaseLabel: string;
  codeLine: number;
}

export interface BucketSortStep {
  type: 'bucket';
  items: ArrayItem[];
  bucketRanges: string[];
  buckets: ArrayItem[][];
  activeArrayIndex: number | null;
  activeBucketIndex: number | null;
  comparingInBucket: [number, number] | null;
  sortedBucketIndices: number[];
  sortedArrayIndices: number[];
  phase: 'init' | 'scatter' | 'sort-buckets' | 'gather' | 'complete';
  caption: string;
  phaseLabel: string;
  codeLine: number;
}

export interface KmpStep {
  type: 'kmp';
  phase: 'lps' | 'search' | 'done';
  text: string;
  pattern: string;
  lps: (number | null)[];
  patternIndex: number;
  textIndex: number;
  lpsLen: number;
  activeLpsIndex: number | null;
  patternOffset: number;
  status: 'idle' | 'comparing' | 'match' | 'mismatch' | 'shift' | 'found' | 'complete';
  matchesFound: number[];
  matchedPatternCount: number;
  caption: string;
  phaseLabel: string;
  codeLine: number;
}

export interface FibonacciStep {
  type: 'fibonacci';
  items: ArrayItem[];
  target: number;
  fibM: number;
  fibMMm1: number;
  fibMMm2: number;
  offset: number;
  upperBound: number;
  probeIndex: number | null;
  foundIndex: number | null;
  status: 'init' | 'comparing' | 'move-right' | 'move-left' | 'found' | 'not-found';
  caption: string;
  phaseLabel: string;
  codeLine: number;
}

export type AlgorithmStep =
  | SortStep
  | RadixStep
  | BucketSortStep
  | KmpStep
  | FibonacciStep;

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ComplexityScenario {
  label: string;
  notation: string;
  plainEnglish: string;
  opsAt: (n: number) => number;
  color: string;
}

export interface AlgorithmMeta {
  id: AlgorithmId;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  plainEnglish: string;
  detailedBreakdown: {
    title: string;
    detail: string;
  }[];
  properties: {
    label: string;
    value: string;
  }[];
  complexity: {
    best: string;
    average: string;
    worst: string;
    space: string;
  };
  complexityGuide: {
    bigOPlainEnglish: string;
    spacePlainEnglish: string;
    spaceFormulaLabel: string;
    spaceAt: (n: number) => number;
    scenarios: {
      best: ComplexityScenario;
      average: ComplexityScenario;
      worst: ComplexityScenario;
    };
  };
  defaultSortInput?: number[];
  defaultSearchInput?: {
    array: number[];
    target: number;
  };
  defaultKmpInput?: {
    text: string;
    pattern: string;
  };
  cCode: string[];
}

export interface UserProgress {
  bestScores: Record<AlgorithmId, number | null>;
  completed: Record<AlgorithmId, boolean>;
}
