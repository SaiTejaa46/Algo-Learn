import { ArrayItem, FibonacciStep } from '../types/algorithm';

export function generateFibonacciSearchSteps(
  sortedValues: number[],
  target: number
): FibonacciStep[] {
  const steps: FibonacciStep[] = [];
  const arr: ArrayItem[] = sortedValues.map((value, idx) => ({
    id: `fib-item-${idx}-${value}`,
    value,
  }));
  const n = arr.length;
  const cloneItems = () => arr.map((item) => ({ ...item }));

  let fibMMm2 = 0;
  let fibMMm1 = 1;
  let fibM = fibMMm2 + fibMMm1;

  while (fibM < n) {
    fibMMm2 = fibMMm1;
    fibMMm1 = fibM;
    fibM = fibMMm2 + fibMMm1;
  }

  let offset = -1;
  let upperBound = n - 1;

  steps.push({
    type: 'fibonacci',
    items: cloneItems(),
    target,
    fibM,
    fibMMm1,
    fibMMm2,
    offset,
    upperBound,
    probeIndex: null,
    foundIndex: null,
    status: 'init',
    caption: `Initialized smallest Fibonacci number fibM = ${fibM} >= n (${n}), with fibMMm1 = ${fibMMm1}, fibMMm2 = ${fibMMm2}, offset = -1. Searching for ${target}.`,
    phaseLabel: 'Initialize Fibonacci Window',
    codeLine: 7,
  });

  while (fibM > 1) {
    const i = Math.min(offset + fibMMm2, n - 1);

    steps.push({
      type: 'fibonacci',
      items: cloneItems(),
      target,
      fibM,
      fibMMm1,
      fibMMm2,
      offset,
      upperBound,
      probeIndex: i,
      foundIndex: null,
      status: 'comparing',
      caption: `Probing index i = min(${offset} + ${fibMMm2}, ${n - 1}) = ${i}: comparing arr[${i}] (${arr[i].value}) with target ${target}.`,
      phaseLabel: 'Compare Probe',
      codeLine: 9,
    });

    if (arr[i].value < target) {
      fibM = fibMMm1;
      fibMMm1 = fibMMm2;
      fibMMm2 = fibM - fibMMm1;
      offset = i;

      steps.push({
        type: 'fibonacci',
        items: cloneItems(),
        target,
        fibM,
        fibMMm1,
        fibMMm2,
        offset,
        upperBound,
        probeIndex: i,
        foundIndex: null,
        status: 'move-right',
        caption: `${arr[i].value} < ${target}: target must be right of index ${i}. Set offset = ${i} and step Fibonacci down by 1 (fibM = ${fibM}).`,
        phaseLabel: 'Shift Right',
        codeLine: 12,
      });
    } else if (arr[i].value > target) {
      fibM = fibMMm2;
      fibMMm1 = fibMMm1 - fibMMm2;
      fibMMm2 = fibM - fibMMm1;
      upperBound = Math.min(upperBound, i - 1);

      steps.push({
        type: 'fibonacci',
        items: cloneItems(),
        target,
        fibM,
        fibMMm1,
        fibMMm2,
        offset,
        upperBound,
        probeIndex: i,
        foundIndex: null,
        status: 'move-left',
        caption: `${arr[i].value} > ${target}: target must be left of index ${i}. Discard indices >= ${i} and step Fibonacci down by 2 (fibM = ${fibM}).`,
        phaseLabel: 'Shift Left',
        codeLine: 15,
      });
    } else {
      steps.push({
        type: 'fibonacci',
        items: cloneItems(),
        target,
        fibM,
        fibMMm1,
        fibMMm2,
        offset,
        upperBound,
        probeIndex: i,
        foundIndex: i,
        status: 'found',
        caption: `Target ${target} found at index ${i}! Returning ${i}.`,
        phaseLabel: 'Match Found',
        codeLine: 16,
      });
      return steps;
    }
  }

  if (fibMMm1 && offset + 1 < n && arr[offset + 1].value === target) {
    const finalIdx = offset + 1;
    steps.push({
      type: 'fibonacci',
      items: cloneItems(),
      target,
      fibM,
      fibMMm1,
      fibMMm2,
      offset,
      upperBound,
      probeIndex: finalIdx,
      foundIndex: finalIdx,
      status: 'found',
      caption: `Final single-element check: arr[${finalIdx}] == ${target}! Target found at index ${finalIdx}.`,
      phaseLabel: 'Match Found',
      codeLine: 19,
    });
    return steps;
  }

  steps.push({
    type: 'fibonacci',
    items: cloneItems(),
    target,
    fibM,
    fibMMm1,
    fibMMm2,
    offset,
    upperBound,
    probeIndex: null,
    foundIndex: null,
    status: 'not-found',
    caption: `Fibonacci window exhausted. Target ${target} is not present in the array (returns -1).`,
    phaseLabel: 'Not Found',
    codeLine: 20,
  });

  return steps;
}
