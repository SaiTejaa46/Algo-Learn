import { KmpStep } from '../types/algorithm';

export function generateKmpSteps(text: string, pattern: string): KmpStep[] {
  const steps: KmpStep[] = [];
  const N = text.length;
  const M = pattern.length;

  const lps: (number | null)[] = Array(M).fill(null);
  lps[0] = 0;

  steps.push({
    type: 'kmp',
    phase: 'lps',
    text,
    pattern,
    lps: [...lps],
    patternIndex: 1,
    textIndex: 0,
    lpsLen: 0,
    activeLpsIndex: 0,
    patternOffset: 0,
    status: 'idle',
    matchesFound: [],
    matchedPatternCount: 0,
    caption: `Phase 1: Building the LPS (Longest Prefix Suffix) table for "${pattern}". Set lps[0] = 0.`,
    phaseLabel: 'Phase 1 · Build LPS',
    codeLine: 1,
  });

  let len = 0;
  let pi = 1;

  while (pi < M) {
    steps.push({
      type: 'kmp',
      phase: 'lps',
      text,
      pattern,
      lps: [...lps],
      patternIndex: pi,
      textIndex: 0,
      lpsLen: len,
      activeLpsIndex: pi,
      patternOffset: 0,
      status: 'comparing',
      matchesFound: [],
      matchedPatternCount: 0,
      caption: `LPS: Comparing pattern[${pi}] ('${pattern[pi]}') with pattern[${len}] ('${pattern[len]}').`,
      phaseLabel: 'Phase 1 · Build LPS',
      codeLine: 3,
    });

    if (pattern[pi] === pattern[len]) {
      len++;
      lps[pi] = len;
      steps.push({
        type: 'kmp',
        phase: 'lps',
        text,
        pattern,
        lps: [...lps],
        patternIndex: pi,
        textIndex: 0,
        lpsLen: len,
        activeLpsIndex: pi,
        patternOffset: 0,
        status: 'match',
        matchesFound: [],
        matchedPatternCount: 0,
        caption: `Match! '${pattern[pi]}' == '${pattern[len - 1]}'. Increment len to ${len} and set lps[${pi}] = ${len}.`,
        phaseLabel: 'Phase 1 · Build LPS',
        codeLine: 4,
      });
      pi++;
    } else if (len !== 0) {
      const prevLen = lps[len - 1] ?? 0;
      steps.push({
        type: 'kmp',
        phase: 'lps',
        text,
        pattern,
        lps: [...lps],
        patternIndex: pi,
        textIndex: 0,
        lpsLen: len,
        activeLpsIndex: len - 1,
        patternOffset: 0,
        status: 'mismatch',
        matchesFound: [],
        matchedPatternCount: 0,
        caption: `Mismatch ('${pattern[pi]}' != '${pattern[len]}'): fall back len from ${len} to lps[${len - 1}] = ${prevLen}.`,
        phaseLabel: 'Phase 1 · Build LPS',
        codeLine: 6,
      });
      len = prevLen;
    } else {
      lps[pi] = 0;
      steps.push({
        type: 'kmp',
        phase: 'lps',
        text,
        pattern,
        lps: [...lps],
        patternIndex: pi,
        textIndex: 0,
        lpsLen: 0,
        activeLpsIndex: pi,
        patternOffset: 0,
        status: 'mismatch',
        matchesFound: [],
        matchedPatternCount: 0,
        caption: `Mismatch and len is 0: no proper prefix matches, so set lps[${pi}] = 0 and advance.`,
        phaseLabel: 'Phase 1 · Build LPS',
        codeLine: 8,
      });
      pi++;
    }
  }

  const finalLps = lps.map((v) => v ?? 0);

  steps.push({
    type: 'kmp',
    phase: 'search',
    text,
    pattern,
    lps: [...finalLps],
    patternIndex: 0,
    textIndex: 0,
    lpsLen: 0,
    activeLpsIndex: null,
    patternOffset: 0,
    status: 'idle',
    matchesFound: [],
    matchedPatternCount: 0,
    caption: `LPS table complete: [${finalLps.join(', ')}]. Phase 2: Searching "${text}" from index 0.`,
    phaseLabel: 'Phase 2 · Search',
    codeLine: 13,
  });

  let i = 0;
  let j = 0;
  const matchesFound: number[] = [];

  while (i < N) {
    steps.push({
      type: 'kmp',
      phase: 'search',
      text,
      pattern,
      lps: [...finalLps],
      patternIndex: j,
      textIndex: i,
      lpsLen: 0,
      activeLpsIndex: null,
      patternOffset: i - j,
      status: 'comparing',
      matchesFound: [...matchesFound],
      matchedPatternCount: j,
      caption: `Comparing text[${i}] ('${text[i]}') with pattern[${j}] ('${pattern[j]}').`,
      phaseLabel: 'Phase 2 · Search',
      codeLine: 15,
    });

    if (pattern[j] === text[i]) {
      const matchedChar = text[i];
      i++;
      j++;

      steps.push({
        type: 'kmp',
        phase: 'search',
        text,
        pattern,
        lps: [...finalLps],
        patternIndex: j - 1,
        textIndex: i - 1,
        lpsLen: 0,
        activeLpsIndex: null,
        patternOffset: i - j,
        status: 'match',
        matchesFound: [...matchesFound],
        matchedPatternCount: j,
        caption: `Characters match ('${matchedChar}'): advancing text index to ${i} and pattern index to ${j}.`,
        phaseLabel: 'Phase 2 · Search',
        codeLine: 15,
      });

      if (j === M) {
        const foundAt = i - j;
        matchesFound.push(foundAt);
        const nextJ = finalLps[j - 1];

        steps.push({
          type: 'kmp',
          phase: 'search',
          text,
          pattern,
          lps: [...finalLps],
          patternIndex: j - 1,
          textIndex: i - 1,
          lpsLen: 0,
          activeLpsIndex: j - 1,
          patternOffset: foundAt,
          status: 'found',
          matchesFound: [...matchesFound],
          matchedPatternCount: M,
          caption: `Full pattern match found at index ${foundAt}! Consulting lps[${j - 1}] = ${nextJ} to continue searching.`,
          phaseLabel: 'Match Found',
          codeLine: 17,
        });

        j = nextJ;

        steps.push({
          type: 'kmp',
          phase: 'search',
          text,
          pattern,
          lps: [...finalLps],
          patternIndex: j,
          textIndex: i,
          lpsLen: 0,
          activeLpsIndex: M - 1,
          patternOffset: i - j,
          status: 'shift',
          matchesFound: [...matchesFound],
          matchedPatternCount: j,
          caption: `Slid pattern using lps[${M - 1}] = ${j}. Next comparison resumes at text[${i}] vs pattern[${j}].`,
          phaseLabel: 'LPS Shift',
          codeLine: 18,
        });
      }
    } else {
      if (j !== 0) {
        const nextJ = finalLps[j - 1];
        steps.push({
          type: 'kmp',
          phase: 'search',
          text,
          pattern,
          lps: [...finalLps],
          patternIndex: j,
          textIndex: i,
          lpsLen: 0,
          activeLpsIndex: j - 1,
          patternOffset: i - j,
          status: 'mismatch',
          matchesFound: [...matchesFound],
          matchedPatternCount: j,
          caption: `Mismatch at text[${i}] ('${text[i]}') vs pattern[${j}] ('${pattern[j]}'). Look up lps[${j - 1}] = ${nextJ}.`,
          phaseLabel: 'Mismatch',
          codeLine: 20,
        });

        j = nextJ;

        steps.push({
          type: 'kmp',
          phase: 'search',
          text,
          pattern,
          lps: [...finalLps],
          patternIndex: j,
          textIndex: i,
          lpsLen: 0,
          activeLpsIndex: null,
          patternOffset: i - j,
          status: 'shift',
          matchesFound: [...matchesFound],
          matchedPatternCount: j,
          caption: `Pattern slides forward to offset ${i - j}! Already-matched prefix of length ${j} is preserved without re-scanning.`,
          phaseLabel: 'LPS Shift',
          codeLine: 20,
        });
      } else {
        steps.push({
          type: 'kmp',
          phase: 'search',
          text,
          pattern,
          lps: [...finalLps],
          patternIndex: 0,
          textIndex: i,
          lpsLen: 0,
          activeLpsIndex: null,
          patternOffset: i - j,
          status: 'mismatch',
          matchesFound: [...matchesFound],
          matchedPatternCount: 0,
          caption: `Mismatch at pattern[0] ('${text[i]}' != '${pattern[0]}'): advance text index to ${i + 1} and slide pattern right by 1.`,
          phaseLabel: 'Advance Text',
          codeLine: 21,
        });
        i++;
      }
    }
  }

  steps.push({
    type: 'kmp',
    phase: 'done',
    text,
    pattern,
    lps: [...finalLps],
    patternIndex: 0,
    textIndex: N,
    lpsLen: 0,
    activeLpsIndex: null,
    patternOffset: Math.max(0, N - M),
    status: 'complete',
    matchesFound: [...matchesFound],
    matchedPatternCount: 0,
    caption:
      matchesFound.length > 0
        ? `KMP Search complete! Found ${matchesFound.length} match${matchesFound.length === 1 ? '' : 'es'} at index ${matchesFound.join(', ')}.`
        : 'KMP Search complete! No occurrences of the pattern were found in the text.',
    phaseLabel: 'Complete',
    codeLine: 24,
  });

  return steps;
}
