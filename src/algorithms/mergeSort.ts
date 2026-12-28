import { ArrayItem, SortStep } from '../types/algorithm';

export function generateMergeSortSteps(inputValues: number[]): SortStep[] {
  const steps: SortStep[] = [];
  const arr: ArrayItem[] = inputValues.map((value, idx) => ({
    id: `ms-item-${idx}-${value}`,
    value,
  }));
  const n = arr.length;
  const globalSorted = new Set<number>();

  const cloneItems = () => arr.map((item) => ({ ...item }));

  steps.push({
    type: 'sort',
    items: cloneItems(),
    comparingIndices: [],
    swappingIndices: [],
    pivotIndex: null,
    sortedIndices: [],
    activeRange: [0, n - 1],
    leftRange: null,
    rightRange: null,
    midIndex: null,
    pointers: {},
    caption: `Starting Merge Sort on ${n} elements. We will recursively split the array into halves and merge them in sorted order.`,
    phaseLabel: 'Initialize',
    codeLine: 0,
  });

  function mergeSort(l: number, r: number) {
    if (l >= r) {
      steps.push({
        type: 'sort',
        items: cloneItems(),
        comparingIndices: [],
        swappingIndices: [],
        pivotIndex: null,
        sortedIndices: Array.from(globalSorted),
        activeRange: [l, r],
        leftRange: null,
        rightRange: null,
        midIndex: null,
        pointers: {},
        caption: `Base case reached at index ${l} (${arr[l].value}): a single-element subarray is already sorted.`,
        phaseLabel: 'Base Case',
        codeLine: 1,
      });
      return;
    }

    const mid = Math.floor((l + r) / 2);

    steps.push({
      type: 'sort',
      items: cloneItems(),
      comparingIndices: [],
      swappingIndices: [],
      pivotIndex: mid,
      sortedIndices: Array.from(globalSorted),
      activeRange: [l, r],
      leftRange: [l, mid],
      rightRange: [mid + 1, r],
      midIndex: mid,
      pointers: {},
      caption: `Splitting subarray [${l}..${r}] at mid = ${mid} into left [${l}..${mid}] and right [${mid + 1}..${r}].`,
      phaseLabel: 'Split',
      codeLine: 2,
    });

    steps.push({
      type: 'sort',
      items: cloneItems(),
      comparingIndices: [],
      swappingIndices: [],
      pivotIndex: null,
      sortedIndices: Array.from(globalSorted),
      activeRange: [l, mid],
      leftRange: [l, mid],
      rightRange: null,
      midIndex: mid,
      pointers: {},
      caption: `Recursing into left half [${l}..${mid}].`,
      phaseLabel: 'Recurse Left',
      codeLine: 3,
    });
    mergeSort(l, mid);

    steps.push({
      type: 'sort',
      items: cloneItems(),
      comparingIndices: [],
      swappingIndices: [],
      pivotIndex: null,
      sortedIndices: Array.from(globalSorted),
      activeRange: [mid + 1, r],
      leftRange: null,
      rightRange: [mid + 1, r],
      midIndex: mid,
      pointers: {},
      caption: `Recursing into right half [${mid + 1}..${r}].`,
      phaseLabel: 'Recurse Right',
      codeLine: 4,
    });
    mergeSort(mid + 1, r);

    merge(l, mid, r);
  }

  function merge(l: number, mid: number, r: number) {
    const leftCopy = arr.slice(l, mid + 1);
    const rightCopy = arr.slice(mid + 1, r + 1);
    const isFinalMerge = l === 0 && r === n - 1;

    steps.push({
      type: 'sort',
      items: cloneItems(),
      comparingIndices: [],
      swappingIndices: [],
      pivotIndex: mid,
      sortedIndices: Array.from(globalSorted),
      activeRange: [l, r],
      leftRange: [l, mid],
      rightRange: [mid + 1, r],
      midIndex: mid,
      pointers: { k: l },
      caption: `Merging sorted halves [${l}..${mid}] and [${mid + 1}..${r}].`,
      phaseLabel: 'Merge Start',
      codeLine: 7,
    });

    let i = 0;
    let j = 0;
    let k = l;
    const placed: ArrayItem[] = [];

    const syncSubarray = () => {
      const remLeft = leftCopy.slice(i);
      const remRight = rightCopy.slice(j);
      const combined = [...placed, ...remLeft, ...remRight];
      for (let idx = 0; idx < combined.length; idx++) {
        arr[l + idx] = combined[idx];
      }
    };

    while (i < leftCopy.length && j < rightCopy.length) {
      const leftPos = k;
      const rightPos = k + (leftCopy.length - i);

      steps.push({
        type: 'sort',
        items: cloneItems(),
        comparingIndices: [leftPos, rightPos],
        swappingIndices: [],
        pivotIndex: null,
        sortedIndices: Array.from(globalSorted),
        activeRange: [l, r],
        leftRange: [l, mid],
        rightRange: [mid + 1, r],
        midIndex: mid,
        pointers: { i: leftPos, j: rightPos, k },
        caption: `Comparing ${leftCopy[i].value} (left) and ${rightCopy[j].value} (right).`,
        phaseLabel: 'Comparing',
        codeLine: 12,
      });

      if (leftCopy[i].value <= rightCopy[j].value) {
        const chosen = leftCopy[i];
        placed.push(chosen);
        i++;
        syncSubarray();
        if (isFinalMerge) globalSorted.add(k);

        steps.push({
          type: 'sort',
          items: cloneItems(),
          comparingIndices: [],
          swappingIndices: [k],
          pivotIndex: null,
          sortedIndices: Array.from(globalSorted),
          activeRange: [l, r],
          leftRange: null,
          rightRange: null,
          midIndex: null,
          pointers: { k },
          caption: `${chosen.value} is smaller or equal — placing ${chosen.value} at index ${k}.`,
          phaseLabel: 'Place Left',
          codeLine: 13,
        });
        k++;
      } else {
        const chosen = rightCopy[j];
        placed.push(chosen);
        j++;
        syncSubarray();
        if (isFinalMerge) globalSorted.add(k);

        steps.push({
          type: 'sort',
          items: cloneItems(),
          comparingIndices: [],
          swappingIndices: [k],
          pivotIndex: null,
          sortedIndices: Array.from(globalSorted),
          activeRange: [l, r],
          leftRange: null,
          rightRange: null,
          midIndex: null,
          pointers: { k },
          caption: `${chosen.value} (right) is smaller — moving ${chosen.value} forward to index ${k}.`,
          phaseLabel: 'Move Right',
          codeLine: 15,
        });
        k++;
      }
    }

    while (i < leftCopy.length) {
      const chosen = leftCopy[i];
      placed.push(chosen);
      i++;
      syncSubarray();
      if (isFinalMerge) globalSorted.add(k);

      steps.push({
        type: 'sort',
        items: cloneItems(),
        comparingIndices: [],
        swappingIndices: [k],
        pivotIndex: null,
        sortedIndices: Array.from(globalSorted),
        activeRange: [l, r],
        leftRange: null,
        rightRange: null,
        midIndex: null,
        pointers: { k },
        caption: `Right half exhausted — copying remaining ${chosen.value} to index ${k}.`,
        phaseLabel: 'Copy Remaining',
        codeLine: 18,
      });
      k++;
    }

    while (j < rightCopy.length) {
      const chosen = rightCopy[j];
      placed.push(chosen);
      j++;
      syncSubarray();
      if (isFinalMerge) globalSorted.add(k);

      steps.push({
        type: 'sort',
        items: cloneItems(),
        comparingIndices: [],
        swappingIndices: [k],
        pivotIndex: null,
        sortedIndices: Array.from(globalSorted),
        activeRange: [l, r],
        leftRange: null,
        rightRange: null,
        midIndex: null,
        pointers: { k },
        caption: `Left half exhausted — copying remaining ${chosen.value} to index ${k}.`,
        phaseLabel: 'Copy Remaining',
        codeLine: 19,
      });
      k++;
    }

    const mergedRangeIndices = Array.from({ length: r - l + 1 }, (_, idx) => l + idx);
    steps.push({
      type: 'sort',
      items: cloneItems(),
      comparingIndices: [],
      swappingIndices: [],
      pivotIndex: null,
      sortedIndices: isFinalMerge
        ? Array.from({ length: n }, (_, idx) => idx)
        : Array.from(new Set([...globalSorted, ...mergedRangeIndices])),
      activeRange: [l, r],
      leftRange: null,
      rightRange: null,
      midIndex: null,
      pointers: {},
      caption: `Subarray [${l}..${r}] is now merged and sorted.`,
      phaseLabel: 'Merged',
      codeLine: 5,
    });
  }

  mergeSort(0, n - 1);

  steps.push({
    type: 'sort',
    items: cloneItems(),
    comparingIndices: [],
    swappingIndices: [],
    pivotIndex: null,
    sortedIndices: Array.from({ length: n }, (_, idx) => idx),
    activeRange: null,
    leftRange: null,
    rightRange: null,
    midIndex: null,
    pointers: {},
    caption: 'Merge Sort complete! All elements are in ascending sorted order.',
    phaseLabel: 'Complete',
    codeLine: 6,
  });

  return steps;
}
