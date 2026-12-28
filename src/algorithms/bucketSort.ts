import { ArrayItem, BucketSortStep } from '../types/algorithm';

const BUCKET_RANGES = ['0–19', '20–39', '40–59', '60–79', '80–99'];
const NUM_BUCKETS = 5;

export function generateBucketSortSteps(inputValues: number[]): BucketSortStep[] {
  const steps: BucketSortStep[] = [];
  const arr: ArrayItem[] = inputValues.map((value, idx) => ({
    id: `bs-item-${idx}-${value}`,
    value,
  }));
  const n = arr.length;

  const cloneItems = () => arr.map((item) => ({ ...item }));
  const buckets: ArrayItem[][] = Array.from({ length: NUM_BUCKETS }, () => []);
  const cloneBuckets = () =>
    buckets.map((b) => b.map((item) => ({ ...item })));

  steps.push({
    type: 'bucket',
    items: cloneItems(),
    bucketRanges: BUCKET_RANGES,
    buckets: cloneBuckets(),
    activeArrayIndex: null,
    activeBucketIndex: null,
    comparingInBucket: null,
    sortedBucketIndices: [],
    sortedArrayIndices: [],
    phase: 'init',
    caption: `Starting Bucket Sort on ${n} elements with 5 range buckets (0–19, 20–39, 40–59, 60–79, 80–99).`,
    phaseLabel: 'Initialize Buckets',
    codeLine: 10,
  });

  // Phase 1: Scatter elements into buckets
  for (let i = 0; i < n; i++) {
    const bi = Math.min(Math.floor(arr[i].value / 20), NUM_BUCKETS - 1);
    buckets[bi].push({ ...arr[i] });

    steps.push({
      type: 'bucket',
      items: cloneItems(),
      bucketRanges: BUCKET_RANGES,
      buckets: cloneBuckets(),
      activeArrayIndex: i,
      activeBucketIndex: bi,
      comparingInBucket: null,
      sortedBucketIndices: [],
      sortedArrayIndices: [],
      phase: 'scatter',
      caption: `Scattering ${arr[i].value}: bucket index = min(${arr[i].value} / 20, 4) = ${bi} (range ${BUCKET_RANGES[bi]}).`,
      phaseLabel: 'Phase 1 · Scatter',
      codeLine: 13,
    });
  }

  // Phase 2: Insertion Sort each non-empty bucket
  const sortedBuckets: number[] = [];
  for (let b = 0; b < NUM_BUCKETS; b++) {
    const bucket = buckets[b];
    if (bucket.length === 0) {
      sortedBuckets.push(b);
      continue;
    }

    steps.push({
      type: 'bucket',
      items: cloneItems(),
      bucketRanges: BUCKET_RANGES,
      buckets: cloneBuckets(),
      activeArrayIndex: null,
      activeBucketIndex: b,
      comparingInBucket: null,
      sortedBucketIndices: [...sortedBuckets],
      sortedArrayIndices: [],
      phase: 'sort-buckets',
      caption: `Sorting Bucket ${b} (${BUCKET_RANGES[b]}) containing ${bucket.length} element${bucket.length === 1 ? '' : 's'} using Insertion Sort.`,
      phaseLabel: 'Phase 2 · Sort Buckets',
      codeLine: 16,
    });

    for (let i = 1; i < bucket.length; i++) {
      const key = bucket[i];
      let j = i - 1;

      while (j >= 0 && bucket[j].value > key.value) {
        steps.push({
          type: 'bucket',
          items: cloneItems(),
          bucketRanges: BUCKET_RANGES,
          buckets: cloneBuckets(),
          activeArrayIndex: null,
          activeBucketIndex: b,
          comparingInBucket: [j, j + 1],
          sortedBucketIndices: [...sortedBuckets],
          sortedArrayIndices: [],
          phase: 'sort-buckets',
          caption: `Bucket ${b}: ${bucket[j].value} > ${key.value}, shifting ${bucket[j].value} right.`,
          phaseLabel: 'Phase 2 · Insertion Sort',
          codeLine: 4,
        });
        bucket[j + 1] = bucket[j];
        j--;
      }
      bucket[j + 1] = key;

      steps.push({
        type: 'bucket',
        items: cloneItems(),
        bucketRanges: BUCKET_RANGES,
        buckets: cloneBuckets(),
        activeArrayIndex: null,
        activeBucketIndex: b,
        comparingInBucket: [j + 1, j + 1],
        sortedBucketIndices: [...sortedBuckets],
        sortedArrayIndices: [],
        phase: 'sort-buckets',
        caption: `Bucket ${b}: placed ${key.value} at bucket position ${j + 1}.`,
        phaseLabel: 'Phase 2 · Insertion Sort',
        codeLine: 6,
      });
    }

    sortedBuckets.push(b);
  }

  // Phase 3: Gather / Concatenate buckets back into arr[]
  let idx = 0;
  const sortedArrayIndices: number[] = [];

  for (let b = 0; b < NUM_BUCKETS; b++) {
    for (let j = 0; j < buckets[b].length; j++) {
      const chosen = buckets[b][j];
      // Swap/move chosen item in arr to idx while keeping unique IDs intact
      const currentPos = arr.findIndex((item) => item.id === chosen.id);
      if (currentPos !== -1 && currentPos !== idx) {
        [arr[idx], arr[currentPos]] = [arr[currentPos], arr[idx]];
      }
      sortedArrayIndices.push(idx);

      steps.push({
        type: 'bucket',
        items: cloneItems(),
        bucketRanges: BUCKET_RANGES,
        buckets: cloneBuckets(),
        activeArrayIndex: idx,
        activeBucketIndex: b,
        comparingInBucket: [j, j],
        sortedBucketIndices: [...sortedBuckets],
        sortedArrayIndices: [...sortedArrayIndices],
        phase: 'gather',
        caption: `Gathering ${chosen.value} from Bucket ${b} (${BUCKET_RANGES[b]}) into sorted arr[${idx}].`,
        phaseLabel: 'Phase 3 · Gather',
        codeLine: 20,
      });
      idx++;
    }
  }

  steps.push({
    type: 'bucket',
    items: cloneItems(),
    bucketRanges: BUCKET_RANGES,
    buckets: cloneBuckets(),
    activeArrayIndex: null,
    activeBucketIndex: null,
    comparingInBucket: null,
    sortedBucketIndices: [...sortedBuckets],
    sortedArrayIndices: Array.from({ length: n }, (_, k) => k),
    phase: 'complete',
    caption: 'Bucket Sort complete! All buckets were sorted and concatenated into ascending order.',
    phaseLabel: 'Complete',
    codeLine: 21,
  });

  return steps;
}
