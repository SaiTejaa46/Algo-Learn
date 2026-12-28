import { AlgorithmId, AlgorithmMeta } from '../types/algorithm';

export const ALGORITHM_ORDER: AlgorithmId[] = [
  'merge-sort',
  'quick-sort',
  'radix-sort',
  'bucket-sort',
  'kmp-search',
  'fibonacci-search',
];

const safeLog2 = (n: number) => (n <= 1 ? 1 : Math.log2(n));

export const ALGORITHMS_META: Record<AlgorithmId, AlgorithmMeta> = {
  'merge-sort': {
    id: 'merge-sort',
    title: 'Merge Sort',
    shortTitle: 'Merge Sort',
    category: 'Divide & Conquer',
    summary:
      'Splits the array in half recursively until single elements remain, then merges sorted halves back together.',
    plainEnglish:
      'Merge Sort follows the Divide and Conquer paradigm: it repeatedly splits an array into two halves until every subarray has size 1 (trivially sorted), then merges adjacent halves in sorted order.',
    detailedBreakdown: [
      {
        title: '1. Divide',
        detail:
          'Find the midpoint mid = left + (right - left) / 2 and split arr[left..right] into left half [left..mid] and right half [mid + 1..right].',
      },
      {
        title: '2. Conquer',
        detail:
          'Recursively call mergeSort on both halves until base case (left >= right) is reached, since a single-element array is already sorted.',
      },
      {
        title: '3. Merge',
        detail:
          'Copy both sorted halves into temporary arrays L[] and R[], compare front elements using two pointers, and write the smaller element back into arr[].',
      },
    ],
    properties: [
      { label: 'Paradigm', value: 'Divide & Conquer' },
      { label: 'In-Place', value: 'No (uses L[] and R[] buffers)' },
      { label: 'Stable', value: 'Yes (preserves equal order)' },
    ],
    complexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(n)',
    },
    complexityGuide: {
      bigOPlainEnglish:
        'Big O measures how operations grow as input size n increases. Merge Sort always splits the array in half log₂(n) times and touches all n elements at each level to merge—so Best, Average, and Worst cases all grow smoothly at n log₂(n).',
      spacePlainEnglish:
        'Merging requires temporary left and right arrays proportional to the input size n, plus O(log n) recursion stack frames, giving O(n) total auxiliary space.',
      spaceFormulaLabel: 'O(n) temporary merge buffers',
      spaceAt: (n) => n,
      scenarios: {
        best: {
          label: 'Best Case (Already Sorted)',
          notation: 'Ω(n log n)',
          plainEnglish: 'Still divides log₂(n) levels and compares elements during merge.',
          opsAt: (n) => Math.round(0.65 * n * safeLog2(n)),
          color: '#10B981',
        },
        average: {
          label: 'Average Case (Random Array)',
          notation: 'Θ(n log n)',
          plainEnglish: 'Consistent halves and linear merges across log₂(n) levels.',
          opsAt: (n) => Math.round(n * safeLog2(n)),
          color: '#38BDF8',
        },
        worst: {
          label: 'Worst Case (Max Comparisons)',
          notation: 'O(n log n)',
          plainEnglish: 'Interleaved values force every comparison at each merge level.',
          opsAt: (n) => Math.round(1.15 * n * safeLog2(n)),
          color: '#F43F5E',
        },
      },
    },
    defaultSortInput: [38, 27, 43, 12, 54, 19, 68, 9],
    cCode: [
      'void mergeSort(int arr[], int l, int r) {',       // 0
      '  if (l >= r) return;',                            // 1
      '  int mid = l + (r - l) / 2;',                     // 2
      '  mergeSort(arr, l, mid);',                        // 3
      '  mergeSort(arr, mid + 1, r);',                    // 4
      '  merge(arr, l, mid, r);',                         // 5
      '}',                                                // 6
      'void merge(int arr[], int l, int mid, int r) {',   // 7
      '  int n1 = mid - l + 1, n2 = r - mid;',            // 8
      '  int L[n1], R[n2]; // copy subarrays into L, R',  // 9
      '  int i = 0, j = 0, k = l;',                       // 10
      '  while (i < n1 && j < n2) {',                     // 11
      '    if (L[i] <= R[j]) {',                          // 12
      '      arr[k++] = L[i++];',                         // 13
      '    } else {',                                     // 14
      '      arr[k++] = R[j++];',                         // 15
      '    }',                                            // 16
      '  }',                                              // 17
      '  while (i < n1) arr[k++] = L[i++];',              // 18
      '  while (j < n2) arr[k++] = R[j++];',              // 19
      '}',                                                // 20
    ],
  },
  'quick-sort': {
    id: 'quick-sort',
    title: 'Quick Sort',
    shortTitle: 'Quick Sort',
    category: 'Partition Sort',
    summary:
      'Picks a pivot element and partitions smaller values to its left and larger values to its right in-place.',
    plainEnglish:
      'Quick Sort picks a pivot element and partitions the array around it so every smaller value sits to the left and every larger value sits to the right, placing the pivot in its final sorted index.',
    detailedBreakdown: [
      {
        title: '1. Pick Pivot',
        detail:
          'In Lomuto partitioning, select the rightmost element arr[high] as the pivot and set boundary pointer i = low - 1.',
      },
      {
        title: '2. Partition',
        detail:
          'Scan j from low to high - 1. Whenever arr[j] <= pivot, increment i and swap arr[i] with arr[j], then place pivot at i + 1.',
      },
      {
        title: '3. Recurse',
        detail:
          'The pivot at index pi is now permanently sorted. Recursively sort the left subarray [low..pi - 1] and right subarray [pi + 1..high].',
      },
    ],
    properties: [
      { label: 'Paradigm', value: 'Divide & Conquer' },
      { label: 'In-Place', value: 'Yes (only stack frames)' },
      { label: 'Stable', value: 'No (long-range swaps)' },
    ],
    complexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)',
      space: 'O(log n)',
    },
    complexityGuide: {
      bigOPlainEnglish:
        'When pivots split the array evenly (Best/Average), recursion depth is log₂(n) and work is O(n log n). If the input is already sorted and arr[high] is always the extreme, partitions shrink by only 1 element per call, degrading to O(n²).',
      spacePlainEnglish:
        'Quick Sort rearranges elements directly inside the input array without temporary copies. Its extra memory is only the recursive call stack: O(log n) on balanced splits (up to O(n) in the unbalanced worst case).',
      spaceFormulaLabel: 'O(log n) recursion call stack (avg)',
      spaceAt: (n) => Math.max(1, Math.round(safeLog2(n))),
      scenarios: {
        best: {
          label: 'Best Case (Balanced Splits)',
          notation: 'Ω(n log n)',
          plainEnglish: 'Pivot lands near the median on every partition.',
          opsAt: (n) => Math.round(0.85 * n * safeLog2(n)),
          color: '#10B981',
        },
        average: {
          label: 'Average Case (Random Order)',
          notation: 'Θ(n log n)',
          plainEnglish: 'Pivots divide subarrays reasonably well with low cache overhead.',
          opsAt: (n) => Math.round(1.1 * n * safeLog2(n)),
          color: '#38BDF8',
        },
        worst: {
          label: 'Worst Case (Sorted + End Pivot)',
          notation: 'O(n²)',
          plainEnglish: 'Unbalanced 0 and (n - 1) partitions create n recursive levels.',
          opsAt: (n) => Math.round((n * (n - 1)) / 2),
          color: '#F43F5E',
        },
      },
    },
    defaultSortInput: [42, 17, 65, 29, 8, 53, 21, 36],
    cCode: [
      'void quickSort(int arr[], int low, int high) {',   // 0
      '  if (low < high) {',                              // 1
      '    int pi = partition(arr, low, high);',          // 2
      '    quickSort(arr, low, pi - 1);',                 // 3
      '    quickSort(arr, pi + 1, high);',                // 4
      '  }',                                              // 5
      '}',                                                // 6
      'int partition(int arr[], int low, int high) {',    // 7
      '  int pivot = arr[high];',                         // 8
      '  int i = low - 1;',                               // 9
      '  for (int j = low; j < high; j++) {',             // 10
      '    if (arr[j] <= pivot) {',                       // 11
      '      i++;',                                       // 12
      '      swap(&arr[i], &arr[j]);',                    // 13
      '    }',                                            // 14
      '  }',                                              // 15
      '  swap(&arr[i + 1], &arr[high]);',                 // 16
      '  return i + 1;',                                  // 17
      '}',                                                // 18
    ],
  },
  'radix-sort': {
    id: 'radix-sort',
    title: 'Radix Sort',
    shortTitle: 'Radix Sort',
    category: 'Non-Comparison Sort',
    summary:
      'Sorts numbers digit by digit from least significant to most significant using stable Counting Sort buckets (0–9).',
    plainEnglish:
      'Radix Sort sorts integers without directly comparing two numbers against each other. Instead, it groups numbers by each digit—starting from the ones place, then tens, then hundreds—using a stable Counting Sort pass per digit.',
    detailedBreakdown: [
      {
        title: '1. Find Maximum Digits',
        detail:
          'Scan the array once to find the largest element m, which determines how many digit passes (exp = 1, 10, 100...) are needed.',
      },
      {
        title: '2. Count Digit Frequencies',
        detail:
          'For the current place exp, extract digit = (arr[i] / exp) % 10 into count[0..9] and convert counts into prefix sums for exact target slots.',
      },
      {
        title: '3. Stable Placement',
        detail:
          'Traverse arr[] backward from n - 1 down to 0, placing each item into output[--count[digit]] so relative order from earlier passes is preserved.',
      },
    ],
    properties: [
      { label: 'Paradigm', value: 'Distribution / Counting' },
      { label: 'In-Place', value: 'No (uses output[] & count[10])' },
      { label: 'Stable', value: 'Yes (essential across passes)' },
    ],
    complexity: {
      best: 'O(d · (n + b))',
      average: 'O(d · (n + b))',
      worst: 'O(d · (n + b))',
      space: 'O(n + b)',
    },
    complexityGuide: {
      bigOPlainEnglish:
        'Radix Sort runs d passes (one per digit in the max value), and each pass scans n elements plus base b = 10 digit buckets. Because it does no element-to-element comparisons, Best, Average, and Worst cases all scale linearly in n for fixed-digit integers.',
      spacePlainEnglish:
        'Each Counting Sort pass allocates a temporary output[n] buffer and a fixed count[10] array (base b = 10), resulting in O(n + b) auxiliary space.',
      spaceFormulaLabel: 'O(n + 10) output buffer + digit counts',
      spaceAt: (n) => n + 10,
      scenarios: {
        best: {
          label: 'Best Case (Small Digit Count d=2)',
          notation: 'Ω(d(n + b))',
          plainEnglish: 'Fewer digits (e.g. 2-digit numbers) require only 2 linear passes.',
          opsAt: (n) => 2 * (n + 10),
          color: '#10B981',
        },
        average: {
          label: 'Average Case (Typical d=3)',
          notation: 'Θ(d(n + b))',
          plainEnglish: 'Three counting passes over n elements and 10 digit buckets.',
          opsAt: (n) => 3 * (n + 10),
          color: '#38BDF8',
        },
        worst: {
          label: 'Worst Case (Larger Digit Width d=5)',
          notation: 'O(d(n + b))',
          plainEnglish: 'More digits increase d, though scaling in n remains strictly linear.',
          opsAt: (n) => 5 * (n + 10),
          color: '#F43F5E',
        },
      },
    },
    defaultSortInput: [72, 15, 84, 29, 32, 9, 45, 61],
    cCode: [
      'int getMax(int arr[], int n) {',                 // 0
      '  int mx = arr[0];',                               // 1
      '  for (int i = 1; i < n; i++)',                    // 2
      '    if (arr[i] > mx) mx = arr[i];',                // 3
      '  return mx;',                                     // 4
      '}',                                                // 5
      'void countSort(int arr[], int n, int exp) {',      // 6
      '  int output[n], count[10] = {0};',                // 7
      '  for (int i = 0; i < n; i++)',                    // 8
      '    count[(arr[i] / exp) % 10]++;',                // 9
      '  for (int i = 1; i < 10; i++)',                   // 10
      '    count[i] += count[i - 1];',                    // 11
      '  for (int i = n - 1; i >= 0; i--) {',             // 12
      '    int d = (arr[i] / exp) % 10;',                  // 13
      '    output[--count[d]] = arr[i];',                 // 14
      '  }',                                              // 15
      '  for (int i = 0; i < n; i++) arr[i] = output[i];',// 16
      '}',                                                // 17
      'void radixSort(int arr[], int n) {',               // 18
      '  int m = getMax(arr, n);',                        // 19
      '  for (int exp = 1; m / exp > 0; exp *= 10)',      // 20
      '    countSort(arr, n, exp);',                      // 21
      '}',                                                // 22
    ],
  },
  'bucket-sort': {
    id: 'bucket-sort',
    title: 'Bucket Sort',
    shortTitle: 'Bucket Sort',
    category: 'Distribution Sort',
    summary:
      'Scatters elements into range buckets, sorts each bucket individually with Insertion Sort, and concatenates them back.',
    plainEnglish:
      'Bucket Sort works by distributing elements into a set of ordered range buckets (such as 0–19, 20–39, ..., 80–99). Each bucket is sorted individually using Insertion Sort, and finally all buckets are gathered in order.',
    detailedBreakdown: [
      {
        title: '1. Scatter into Buckets',
        detail:
          'Create k empty range buckets. For each element arr[i], compute bucket index bi = min(arr[i] / 20, k - 1) and insert arr[i] into buckets[bi].',
      },
      {
        title: '2. Sort Each Bucket',
        detail:
          'Run Insertion Sort inside each non-empty bucket. Because buckets hold small subsets, sorting each bucket is fast.',
      },
      {
        title: '3. Concatenate Buckets',
        detail:
          'Traverse buckets 0 through k - 1 in order and copy their sorted elements sequentially back into the original array arr[].',
      },
    ],
    properties: [
      { label: 'Paradigm', value: 'Scatter-Gather' },
      { label: 'In-Place', value: 'No (uses bucket buffers)' },
      { label: 'Stable', value: 'Yes (with Insertion Sort)' },
    ],
    complexity: {
      best: 'O(n + k)',
      average: 'O(n + k)',
      worst: 'O(n²)',
      space: 'O(n + k)',
    },
    complexityGuide: {
      bigOPlainEnglish:
        'When input values are uniformly distributed across k buckets (Best/Average), each bucket holds only a few items so Insertion Sort finishes in O(1) per bucket, giving linear O(n + k) time. If all elements cluster into a single bucket, Insertion Sort falls back to O(n²).',
      spacePlainEnglish:
        'Storing n elements across k dynamic buckets (plus bucket size counters) requires O(n + k) auxiliary memory.',
      spaceFormulaLabel: 'O(n + k) bucket storage + counters',
      spaceAt: (n) => n + 5,
      scenarios: {
        best: {
          label: 'Best Case (Uniform Distribution)',
          notation: 'Ω(n + k)',
          plainEnglish: 'Elements spread evenly so each bucket is tiny or nearly sorted.',
          opsAt: (n) => n + 5,
          color: '#10B981',
        },
        average: {
          label: 'Average Case (Evenly Spread Input)',
          notation: 'Θ(n + k)',
          plainEnglish: 'Scatter + small insertion sorts + gather stay linear.',
          opsAt: (n) => Math.round(1.6 * n + 5),
          color: '#38BDF8',
        },
        worst: {
          label: 'Worst Case (All Items in 1 Bucket)',
          notation: 'O(n²)',
          plainEnglish: 'Reverse-sorted elements land in one bucket, causing O(n²) shifts.',
          opsAt: (n) => Math.round((n * (n - 1)) / 2),
          color: '#F43F5E',
        },
      },
    },
    defaultSortInput: [42, 11, 78, 25, 63, 8, 51, 92, 34, 67],
    cCode: [
      'void insertionSort(int b[], int sz) {',           // 0
      '  for (int i = 1; i < sz; i++) {',                 // 1
      '    int key = b[i], j = i - 1;',                   // 2
      '    while (j >= 0 && b[j] > key) {',               // 3
      '      b[j + 1] = b[j]; j--;',                      // 4
      '    }',                                            // 5
      '    b[j + 1] = key;',                              // 6
      '  }',                                              // 7
      '}',                                                // 8
      'void bucketSort(int arr[], int n) {',              // 9
      '  int buckets[5][n], sizes[5] = {0};',             // 10
      '  for (int i = 0; i < n; i++) {',                  // 11
      '    int bi = min(arr[i] / 20, 4);',                // 12
      '    buckets[bi][sizes[bi]++] = arr[i];',           // 13
      '  }',                                              // 14
      '  for (int b = 0; b < 5; b++)',                    // 15
      '    insertionSort(buckets[b], sizes[b]);',         // 16
      '  int idx = 0;',                                   // 17
      '  for (int b = 0; b < 5; b++)',                    // 18
      '    for (int j = 0; j < sizes[b]; j++)',           // 19
      '      arr[idx++] = buckets[b][j];',                // 20
      '}',                                                // 21
    ],
  },
  'kmp-search': {
    id: 'kmp-search',
    title: 'KMP Pattern Search',
    shortTitle: 'KMP Search',
    category: 'String Matching',
    summary:
      'Searches text in linear time by precomputing a failure table (LPS) so mismatches never re-scan known characters.',
    plainEnglish:
      'Knuth-Morris-Pratt (KMP) eliminates redundant character comparisons by precomputing an LPS (Longest Proper Prefix which is also Suffix) array for the pattern before scanning the text.',
    detailedBreakdown: [
      {
        title: '1. Build LPS Table',
        detail:
          'For every index i in pat[0..M-1], lps[i] stores the length of the longest proper prefix of pat[0..i] that matches a suffix of pat[0..i].',
      },
      {
        title: '2. Scan Without Backtracking',
        detail:
          'Compare txt[i] and pat[j]. On a match, advance both i and j. When j == M, record a match at i - j and set j = lps[j - 1].',
      },
      {
        title: '3. Smart Shift on Mismatch',
        detail:
          'If txt[i] != pat[j] and j != 0, keep i fixed and shift pattern forward via j = lps[j - 1] so known prefix matches are reused.',
      },
    ],
    properties: [
      { label: 'Paradigm', value: 'Pattern Preprocessing' },
      { label: 'Text Pointer', value: 'Strictly non-decreasing' },
      { label: 'Overlapping Matches', value: 'Fully supported' },
    ],
    complexity: {
      best: 'O(n + m)',
      average: 'O(n + m)',
      worst: 'O(n + m)',
      space: 'O(m)',
    },
    complexityGuide: {
      bigOPlainEnglish:
        'Unlike naive search (which can fall back to O(n · m) on repeating text like "AAAAAB"), KMP builds the LPS table in O(m) and never moves text pointer i backward—guaranteeing linear O(n + m) time across Best, Average, and Worst cases.',
      spacePlainEnglish:
        'KMP only allocates one integer array lps[M] of size equal to the pattern length m (with m <= n), keeping auxiliary memory strictly O(m).',
      spaceFormulaLabel: 'O(m) LPS failure table (pattern size)',
      spaceAt: (n) => Math.max(3, Math.round(n * 0.2)),
      scenarios: {
        best: {
          label: 'Best Case (Early Mismatches)',
          notation: 'Ω(n + m)',
          plainEnglish: 'Immediate mismatch at pat[0] advances i once per character.',
          opsAt: (n) => n + Math.max(4, Math.round(n * 0.2)),
          color: '#10B981',
        },
        average: {
          label: 'Average Case (Mixed Text)',
          notation: 'Θ(n + m)',
          plainEnglish: 'Occasional LPS fallbacks keep total comparisons linear.',
          opsAt: (n) => Math.round(1.35 * n + Math.max(4, n * 0.25)),
          color: '#38BDF8',
        },
        worst: {
          label: 'Worst Case (Repeating Prefix Shifts)',
          notation: 'O(n + m)',
          plainEnglish: 'Amortized at most 2n text comparisons + 2m LPS comparisons.',
          opsAt: (n) => Math.round(2 * n + 2 * Math.max(4, n * 0.2)),
          color: '#F43F5E',
        },
      },
    },
    defaultKmpInput: {
      text: 'ABABDABACDABABCABAB',
      pattern: 'ABABCABAB',
    },
    cCode: [
      'void computeLPS(char* pat, int M, int* lps) {',    // 0
      '  int len = 0, i = 1; lps[0] = 0;',                // 1
      '  while (i < M) {',                                // 2
      '    if (pat[i] == pat[len]) {',                    // 3
      '      lps[i++] = ++len;',                          // 4
      '    } else if (len != 0) {',                       // 5
      '      len = lps[len - 1];',                        // 6
      '    } else {',                                     // 7
      '      lps[i++] = 0;',                              // 8
      '    }',                                            // 9
      '  }',                                              // 10
      '}',                                                // 11
      'void KMPSearch(char* pat, char* txt) {',           // 12
      '  int i = 0, j = 0;',                              // 13
      '  while (i < N) {',                                // 14
      '    if (pat[j] == txt[i]) { i++; j++; }',          // 15
      '    if (j == M) {',                                // 16
      '      printf("Found at %d", i - j);',              // 17
      '      j = lps[j - 1];',                            // 18
      '    } else if (i < N && pat[j] != txt[i]) {',      // 19
      '      if (j != 0) j = lps[j - 1];',                // 20
      '      else i++;',                                  // 21
      '    }',                                            // 22
      '  }',                                              // 23
      '}',                                                // 24
    ],
  },
  'fibonacci-search': {
    id: 'fibonacci-search',
    title: 'Fibonacci Search',
    shortTitle: 'Fibonacci',
    category: 'Interval Search',
    summary:
      'Searches a sorted array in O(log n) time using Fibonacci numbers instead of division to split the search interval.',
    plainEnglish:
      'Fibonacci Search locates a target in a sorted array by dividing the range into unequal Fibonacci-sized blocks (~38% / ~62%). Unlike Binary Search, it uses only addition and subtraction—no division or bit-shifting.',
    detailedBreakdown: [
      {
        title: '1. Find Smallest Fib >= n',
        detail:
          'Generate consecutive Fibonacci numbers (fibMMm2, fibMMm1, fibM) until fibM is greater than or equal to array length n, and set offset = -1.',
      },
      {
        title: '2. Probe & Compare',
        detail:
          'Check index i = min(offset + fibMMm2, n - 1). If arr[i] == x, return i immediately.',
      },
      {
        title: '3. Shift Fibonacci Window',
        detail:
          'If arr[i] < x, move 1 step down in Fibonacci numbers and set offset = i (discard left). If arr[i] > x, move 2 steps down (discard right).',
      },
    ],
    properties: [
      { label: 'Prerequisite', value: 'Sorted array' },
      { label: 'Arithmetic', value: 'Only + and − (no division)' },
      { label: 'Cache Behavior', value: 'Good for large/tape arrays' },
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(log n)',
      space: 'O(1)',
    },
    complexityGuide: {
      bigOPlainEnglish:
        'Each comparison eliminates either ~38% (fibMMm2) or ~62% (fibMMm1) of the remaining array, shrinking the search space exponentially. Even for 128 items, the worst case needs only ~8–9 probes—logarithmic O(log n) growth.',
      spacePlainEnglish:
        'Fibonacci Search only tracks four scalar integer variables (fibMMm2, fibMMm1, fibM, offset) in an iterative loop, requiring strictly constant O(1) extra memory.',
      spaceFormulaLabel: 'O(1) constant scalar variables',
      spaceAt: () => 4,
      scenarios: {
        best: {
          label: 'Best Case (First Probe Hit)',
          notation: 'Ω(1)',
          plainEnglish: 'Target matches at the very first Fibonacci probe index.',
          opsAt: () => 1,
          color: '#10B981',
        },
        average: {
          label: 'Average Case (Typical Target)',
          notation: 'Θ(log n)',
          plainEnglish: 'Shrinks by golden-ratio steps in roughly log₂(n) probes.',
          opsAt: (n) => Math.max(1, Math.round(0.9 * safeLog2(n))),
          color: '#38BDF8',
        },
        worst: {
          label: 'Worst Case (Target Absent / Leaf)',
          notation: 'O(log n)',
          plainEnglish: 'Follows the longer ~62% branch down to fibM = 1 (~1.44 log₂ n).',
          opsAt: (n) => Math.max(2, Math.round(1.44 * safeLog2(n))),
          color: '#F43F5E',
        },
      },
    },
    defaultSearchInput: {
      array: [10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 96],
      target: 85,
    },
    cCode: [
      'int fibSearch(int arr[], int x, int n) {',         // 0
      '  int fibMMm2 = 0, fibMMm1 = 1;',                  // 1
      '  int fibM = fibMMm2 + fibMMm1;',                  // 2
      '  while (fibM < n) {',                             // 3
      '    fibMMm2 = fibMMm1; fibMMm1 = fibM;',           // 4
      '    fibM = fibMMm2 + fibMMm1;',                    // 5
      '  }',                                              // 6
      '  int offset = -1;',                               // 7
      '  while (fibM > 1) {',                             // 8
      '    int i = min(offset + fibMMm2, n - 1);',        // 9
      '    if (arr[i] < x) {',                            // 10
      '      fibM = fibMMm1; fibMMm1 = fibMMm2;',         // 11
      '      fibMMm2 = fibM - fibMMm1; offset = i;',      // 12
      '    } else if (arr[i] > x) {',                     // 13
      '      fibM = fibMMm2; fibMMm1 -= fibMMm2;',        // 14
      '      fibMMm2 = fibM - fibMMm1;',                  // 15
      '    } else return i;',                             // 16
      '  }',                                              // 17
      '  if (fibMMm1 && arr[offset + 1] == x)',           // 18
      '    return offset + 1;',                           // 19
      '  return -1;',                                     // 20
      '}',                                                // 21
    ],
  },
};
