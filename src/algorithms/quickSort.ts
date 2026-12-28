import { ArrayItem, SortStep } from '../types/algorithm';

export function generateQuickSortSteps(inputValues: number[]): SortStep[] {
  const steps: SortStep[] = [];
  const arr: ArrayItem[] = inputValues.map((value, idx) => ({
    id: `qs-item-${idx}-${value}`,
    value,
  }));
  const n = arr.length;
  const sorted = new Set<number>();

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
    caption: `Starting Quick Sort on ${n} elements using Lomuto partitioning (last element as pivot).`,
    phaseLabel: 'Initialize',
    codeLine: 0,
  });

  function quickSort(low: number, high: number) {
    if (low < high) {
      steps.push({
        type: 'sort',
        items: cloneItems(),
        comparingIndices: [],
        swappingIndices: [],
        pivotIndex: null,
        sortedIndices: Array.from(sorted),
        activeRange: [low, high],
        leftRange: null,
        rightRange: null,
        midIndex: null,
        pointers: {},
        caption: `Partitioning subarray [${low}..${high}].`,
        phaseLabel: 'Partition',
        codeLine: 2,
      });

      const pi = partition(low, high);
      sorted.add(pi);

      steps.push({
        type: 'sort',
        items: cloneItems(),
        comparingIndices: [],
        swappingIndices: [],
        pivotIndex: null,
        sortedIndices: Array.from(sorted),
        activeRange: [low, high],
        leftRange: null,
        rightRange: null,
        midIndex: null,
        pointers: {},
        caption: `Pivot ${arr[pi].value} is now locked in its final sorted position at index ${pi}.`,
        phaseLabel: 'Pivot Locked',
        codeLine: 17,
      });

      if (low < pi - 1) {
        steps.push({
          type: 'sort',
          items: cloneItems(),
          comparingIndices: [],
          swappingIndices: [],
          pivotIndex: null,
          sortedIndices: Array.from(sorted),
          activeRange: [low, pi - 1],
          leftRange: null,
          rightRange: null,
          midIndex: null,
          pointers: {},
          caption: `Recursing on left partition [${low}..${pi - 1}].`,
          phaseLabel: 'Recurse Left',
          codeLine: 3,
        });
      }
      quickSort(low, pi - 1);

      if (pi + 1 < high) {
        steps.push({
          type: 'sort',
          items: cloneItems(),
          comparingIndices: [],
          swappingIndices: [],
          pivotIndex: null,
          sortedIndices: Array.from(sorted),
          activeRange: [pi + 1, high],
          leftRange: null,
          rightRange: null,
          midIndex: null,
          pointers: {},
          caption: `Recursing on right partition [${pi + 1}..${high}].`,
          phaseLabel: 'Recurse Right',
          codeLine: 4,
        });
      }
      quickSort(pi + 1, high);
    } else if (low === high && low >= 0 && low < n) {
      sorted.add(low);
      steps.push({
        type: 'sort',
        items: cloneItems(),
        comparingIndices: [],
        swappingIndices: [],
        pivotIndex: null,
        sortedIndices: Array.from(sorted),
        activeRange: [low, high],
        leftRange: null,
        rightRange: null,
        midIndex: null,
        pointers: {},
        caption: `Single element ${arr[low].value} at index ${low} is already in its sorted position.`,
        phaseLabel: 'Base Case',
        codeLine: 1,
      });
    }
  }

  function partition(low: number, high: number): number {
    const pivot = arr[high];
    let i = low - 1;

    steps.push({
      type: 'sort',
      items: cloneItems(),
      comparingIndices: [],
      swappingIndices: [],
      pivotIndex: high,
      sortedIndices: Array.from(sorted),
      activeRange: [low, high],
      leftRange: null,
      rightRange: null,
      midIndex: null,
      pointers: { i, j: low },
      caption: `Selected pivot = ${pivot.value} at index ${high}. Boundary pointer i starts at ${i}.`,
      phaseLabel: 'Choose Pivot',
      codeLine: 8,
    });

    for (let j = low; j < high; j++) {
      steps.push({
        type: 'sort',
        items: cloneItems(),
        comparingIndices: [j, high],
        swappingIndices: [],
        pivotIndex: high,
        sortedIndices: Array.from(sorted),
        activeRange: [low, high],
        leftRange: null,
        rightRange: null,
        midIndex: null,
        pointers: { i, j },
        caption: `Comparing ${arr[j].value} (index ${j}) with pivot ${pivot.value}.`,
        phaseLabel: 'Comparing',
        codeLine: 11,
      });

      if (arr[j].value <= pivot.value) {
        i++;
        if (i !== j) {
          const leftVal = arr[i].value;
          const rightVal = arr[j].value;
          [arr[i], arr[j]] = [arr[j], arr[i]];

          steps.push({
            type: 'sort',
            items: cloneItems(),
            comparingIndices: [],
            swappingIndices: [i, j],
            pivotIndex: high,
            sortedIndices: Array.from(sorted),
            activeRange: [low, high],
            leftRange: null,
            rightRange: null,
            midIndex: null,
            pointers: { i, j },
            caption: `${rightVal} <= ${pivot.value}: incremented i to ${i} and swapped ${leftVal} with ${rightVal}.`,
            phaseLabel: 'Swapping',
            codeLine: 13,
          });
        } else {
          steps.push({
            type: 'sort',
            items: cloneItems(),
            comparingIndices: [j],
            swappingIndices: [],
            pivotIndex: high,
            sortedIndices: Array.from(sorted),
            activeRange: [low, high],
            leftRange: null,
            rightRange: null,
            midIndex: null,
            pointers: { i, j },
            caption: `${arr[j].value} <= ${pivot.value}: incremented i to ${i} (already in place, no swap needed).`,
            phaseLabel: 'Advance Boundary',
            codeLine: 12,
          });
        }
      }
    }

    const pivotFinal = i + 1;
    if (pivotFinal !== high) {
      const displaced = arr[pivotFinal].value;
      [arr[pivotFinal], arr[high]] = [arr[high], arr[pivotFinal]];

      steps.push({
        type: 'sort',
        items: cloneItems(),
        comparingIndices: [],
        swappingIndices: [pivotFinal, high],
        pivotIndex: pivotFinal,
        sortedIndices: Array.from(sorted),
        activeRange: [low, high],
        leftRange: null,
        rightRange: null,
        midIndex: null,
        pointers: { i: pivotFinal },
        caption: `Placing pivot ${pivot.value} into its final boundary slot by swapping with ${displaced} at index ${pivotFinal}.`,
        phaseLabel: 'Place Pivot',
        codeLine: 16,
      });
    }

    return pivotFinal;
  }

  quickSort(0, n - 1);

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
    caption: 'Quick Sort complete! Every pivot and partition is sorted in ascending order.',
    phaseLabel: 'Complete',
    codeLine: 6,
  });

  return steps;
}
