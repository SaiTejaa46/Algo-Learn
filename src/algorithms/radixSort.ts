import { ArrayItem, RadixStep } from '../types/algorithm';

export function generateRadixSortSteps(inputValues: number[]): RadixStep[] {
  const steps: RadixStep[] = [];
  let arr: ArrayItem[] = inputValues.map((value, idx) => ({
    id: `rx-item-${idx}-${value}`,
    value,
  }));
  const n = arr.length;

  const cloneItems = () => arr.map((item) => ({ ...item }));
  const emptyBuckets = (): ArrayItem[][] => Array.from({ length: 10 }, () => []);
  const cloneBuckets = (b: ArrayItem[][]) => b.map((bucket) => bucket.map((item) => ({ ...item })));

  const maxVal = Math.max(...arr.map((x) => x.value), 0);

  steps.push({
    type: 'radix',
    items: cloneItems(),
    exp: 1,
    activeIndex: null,
    activeDigit: null,
    counts: Array(10).fill(0),
    buckets: emptyBuckets(),
    sortedIndices: [],
    status: 'init',
    caption: `Starting Radix Sort on ${n} integers. Found maximum value ${maxVal}, so we process digits from least significant (1s) upward.`,
    phaseLabel: 'Find Max Value',
    codeLine: 19,
  });

  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    const placeName = exp === 1 ? 'Ones (1s)' : exp === 10 ? 'Tens (10s)' : `${exp}s`;
    const counts = Array(10).fill(0);
    const buckets = emptyBuckets();

    steps.push({
      type: 'radix',
      items: cloneItems(),
      exp,
      activeIndex: null,
      activeDigit: null,
      counts: [...counts],
      buckets: cloneBuckets(buckets),
      sortedIndices: [],
      status: 'init',
      caption: `Pass exp = ${exp} (${placeName} digit): initializing count[0..9] to 0.`,
      phaseLabel: `Pass exp = ${exp}`,
      codeLine: 20,
    });

    // Step 1: Count frequencies and show elements dropping into digit buckets 0..9
    for (let i = 0; i < n; i++) {
      const digit = Math.floor(arr[i].value / exp) % 10;
      counts[digit]++;
      buckets[digit].push({ ...arr[i] });

      steps.push({
        type: 'radix',
        items: cloneItems(),
        exp,
        activeIndex: i,
        activeDigit: digit,
        counts: [...counts],
        buckets: cloneBuckets(buckets),
        sortedIndices: [],
        status: 'counting',
        caption: `Inspecting ${arr[i].value}: (${arr[i].value} / ${exp}) % 10 = ${digit}. Incremented count[${digit}] to ${counts[digit]}.`,
        phaseLabel: `Count ${placeName}`,
        codeLine: 9,
      });
    }

    // Step 2: Prefix sums
    for (let d = 1; d < 10; d++) {
      counts[d] += counts[d - 1];
    }

    steps.push({
      type: 'radix',
      items: cloneItems(),
      exp,
      activeIndex: null,
      activeDigit: null,
      counts: [...counts],
      buckets: cloneBuckets(buckets),
      sortedIndices: [],
      status: 'prefix',
      caption: `Computed prefix sums in count[0..9] so each digit knows its ending index in output[].`,
      phaseLabel: `Prefix Sums`,
      codeLine: 11,
    });

    // Step 3: Build output stably from right to left
    const output: ArrayItem[] = Array(n);
    for (let i = n - 1; i >= 0; i--) {
      const digit = Math.floor(arr[i].value / exp) % 10;
      counts[digit]--;
      const targetPos = counts[digit];
      output[targetPos] = arr[i];

      steps.push({
        type: 'radix',
        items: cloneItems(),
        exp,
        activeIndex: i,
        activeDigit: digit,
        counts: [...counts],
        buckets: cloneBuckets(buckets),
        sortedIndices: [],
        status: 'placing',
        caption: `Placing ${arr[i].value} (digit ${digit}) from back into output[${targetPos}] to preserve stability.`,
        phaseLabel: `Build Output`,
        codeLine: 14,
      });
    }

    // Copy output back to arr so bars smoothly glide to new positions
    arr = output;

    steps.push({
      type: 'radix',
      items: cloneItems(),
      exp,
      activeIndex: null,
      activeDigit: null,
      counts: [...counts],
      buckets: cloneBuckets(buckets),
      sortedIndices: [],
      status: 'pass-done',
      caption: `Copied output[] back to arr[]. Array is now sorted by the ${placeName} digit!`,
      phaseLabel: `Pass exp = ${exp} Done`,
      codeLine: 16,
    });
  }

  steps.push({
    type: 'radix',
    items: cloneItems(),
    exp: 1,
    activeIndex: null,
    activeDigit: null,
    counts: Array(10).fill(0),
    buckets: emptyBuckets(),
    sortedIndices: Array.from({ length: n }, (_, idx) => idx),
    status: 'complete',
    caption: 'Radix Sort complete! Every digit pass finished in linear O(d · (n + b)) time.',
    phaseLabel: 'Complete',
    codeLine: 22,
  });

  return steps;
}
