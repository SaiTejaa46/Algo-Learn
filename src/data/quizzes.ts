import { AlgorithmId, QuizQuestion } from '../types/algorithm';

export const ALGORITHM_QUIZZES: Record<AlgorithmId, QuizQuestion[]> = {
  'merge-sort': [
    {
      id: 'ms-q1',
      question: 'What is the worst-case time complexity of Merge Sort for an array of n elements?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
      correctIndex: 1,
      explanation:
        'Merge Sort always splits the array in half (log n levels) and merges n elements across each level, giving O(n log n) even in the worst case.',
    },
    {
      id: 'ms-q2',
      question: 'Suppose Merge Sort is merging two sorted halves L = [12, 38] and R = [9, 27]. What is the first element placed into the merged array?',
      options: ['12', '38', '9', '27'],
      correctIndex: 2,
      explanation:
        'Merge compares the front of L (12) and the front of R (9). Since 9 < 12, 9 is placed into the merged array first.',
    },
    {
      id: 'ms-q3',
      question: 'How much auxiliary (extra) space does standard array-based Merge Sort require?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      correctIndex: 2,
      explanation:
        'Standard Merge Sort allocates temporary left and right arrays (or a single auxiliary buffer of size n) while merging halves, requiring O(n) extra space.',
    },
    {
      id: 'ms-q4',
      question: 'When merging L and R, why do we use the condition if (L[i] <= R[j]) rather than strict < ?',
      options: [
        'It makes Merge Sort run in O(n) time',
        'It preserves the relative order of equal elements (stability)',
        'It prevents array index out-of-bounds errors',
        'It eliminates the need for recursion',
      ],
      correctIndex: 1,
      explanation:
        'Picking from the left half first when L[i] == R[j] keeps equal elements in their original relative order, making Merge Sort a stable sorting algorithm.',
    },
    {
      id: 'ms-q5',
      question: 'In mergeSort(arr, l, r) on an 8-element array (indices 0..7), what are the two recursive subproblems created on the very first split?',
      options: [
        'Indices [0..2] and [3..7]',
        'Indices [0..3] and [4..7]',
        'Indices [0..4] and [5..7]',
        'Indices [0..1] and [2..7]',
      ],
      correctIndex: 1,
      explanation:
        'With l = 0 and r = 7, mid = floor((0 + 7) / 2) = 3, so the array splits evenly into [0..3] and [4..7].',
    },
  ],
  'quick-sort': [
    {
      id: 'qs-q1',
      question: 'In Lomuto partitioning, how is the pivot chosen in our standard C implementation?',
      options: [
        'The middle element arr[(low + high) / 2]',
        'The smallest element in the subarray',
        'The last element arr[high]',
        'The average of the first and last elements',
      ],
      correctIndex: 2,
      explanation:
        'Lomuto partition picks the rightmost element arr[high] as the pivot and scans left-to-right with pointer j to group smaller elements before i + 1.',
    },
    {
      id: 'qs-q2',
      question: 'Given [25, 10, 40, 18] with pivot = 18 (index 3) and i = -1, what happens after scanning j = 0 (25) and j = 1 (10)?',
      options: [
        '25 swaps with 18 immediately',
        'i becomes 0 and 10 swaps with 25, giving [10, 25, 40, 18]',
        'Nothing changes because 25 > 18',
        '40 swaps with 10, giving [25, 40, 10, 18]',
      ],
      correctIndex: 1,
      explanation:
        'At j = 0, 25 > 18 so nothing swaps. At j = 1, 10 <= 18 so i increments from -1 to 0 and arr[0] (25) swaps with arr[1] (10).',
    },
    {
      id: 'qs-q3',
      question: 'What is Quick Sort’s worst-case time complexity, and when does it happen?',
      options: [
        'O(n log n), when all elements are distinct',
        'O(n²), when the pivot consistently lands at an extreme (already sorted or reverse-sorted input)',
        'O(n), when the array has duplicate values',
        'O(log n), when the pivot is always the median',
      ],
      correctIndex: 1,
      explanation:
        'If the pivot is always the smallest or largest element, partitions have size n - 1 and 0, creating n levels of recursion and O(n²) total work.',
    },
    {
      id: 'qs-q4',
      question: 'After partition(arr, low, high) finishes and returns pivot index pi, what is guaranteed about arr[pi]?',
      options: [
        'It is the minimum value in the entire array',
        'It is in its final sorted position and will never move again',
        'Every element to its right is strictly smaller than it',
        'The subarrays on both sides are already completely sorted',
      ],
      correctIndex: 1,
      explanation:
        'Partition places all elements <= pivot to the left and > pivot to the right, so the pivot itself now sits at its exact final sorted index.',
    },
    {
      id: 'qs-q5',
      question: 'Why is Quick Sort often faster in practice than Merge Sort despite having the same O(n log n) average time?',
      options: [
        'It requires O(n) extra memory for temporary arrays',
        'It sorts in-place with great cache locality and tiny inner-loop overhead',
        'It never needs recursion',
        'It always guarantees O(n) worst-case time',
      ],
      correctIndex: 1,
      explanation:
        'Quick Sort operates in-place on contiguous memory (O(log n) stack space), avoiding Merge Sort’s O(n) buffer allocations and extra copies.',
    },
  ],
  'radix-sort': [
    {
      id: 'rx-q1',
      question: 'In LSD Radix Sort, in what order are the digits of integers processed?',
      options: [
        'From most significant digit to least significant digit',
        'From least significant digit (1s place) to most significant digit',
        'In random digit order',
        'Only the middle digit is sorted',
      ],
      correctIndex: 1,
      explanation:
        'Least Significant Digit (LSD) Radix Sort starts at exp = 1 (ones place), then exp = 10 (tens place), and continues until m / exp == 0.',
    },
    {
      id: 'rx-q2',
      question: 'Why MUST the subroutine (countSort) used inside Radix Sort be stable?',
      options: [
        'To reduce auxiliary space from O(n) to O(1)',
        'So elements sorted by earlier (less significant) digits keep their relative order when later digits tie',
        'Because C arrays cannot store negative numbers',
        'To guarantee O(n log n) comparisons',
      ],
      correctIndex: 1,
      explanation:
        'If two numbers share the same tens digit (e.g. 21 and 29), stability ensures 21 stays before 29 from the earlier ones-digit pass.',
    },
    {
      id: 'rx-q3',
      question: 'In countSort, why does the placement loop iterate backward from i = n - 1 down to 0?',
      options: [
        'Because C for-loops run faster backward',
        'To preserve the original relative order of duplicate digits using prefix sums',
        'To sort the array in descending order',
        'Because count[0] is always uninitialized',
      ],
      correctIndex: 1,
      explanation:
        'Prefix sums point to the end of each digit’s output block; placing elements from right to left (--count[d]) keeps earlier elements at lower indices.',
    },
    {
      id: 'rx-q4',
      question: 'What is the time complexity of Radix Sort for n integers with d digits in base b?',
      options: ['O(n log n)', 'O(d · (n + b))', 'O(n²)', 'O(b · log n)'],
      correctIndex: 1,
      explanation:
        'Radix Sort performs d counting-sort passes, and each pass takes O(n + b) time (where b = 10 for decimal digits), giving O(d · (n + b)).',
    },
    {
      id: 'rx-q5',
      question: 'After the first pass (exp = 1) on [45, 21, 35, 19], what is the array order?',
      options: [
        '[19, 21, 35, 45]',
        '[21, 45, 35, 19]',
        '[21, 35, 45, 19]',
        '[45, 35, 21, 19]',
      ],
      correctIndex: 1,
      explanation:
        'Sorted stably by ones digits (1, 5, 5, 9): 21 comes first, 45 stays before 35 (both end in 5), and 19 comes last.',
    },
  ],
  'bucket-sort': [
    {
      id: 'bs-q1',
      question: 'What are the three main phases of Bucket Sort?',
      options: [
        'Choose pivot, partition around pivot, recurse',
        'Scatter elements into buckets, sort each bucket, concatenate buckets back',
        'Build LPS table, compare characters, shift pattern',
        'Build a max-heap, extract root, heapify',
      ],
      correctIndex: 1,
      explanation:
        'Bucket Sort distributes items into range buckets (scatter), sorts each bucket (typically with Insertion Sort), and gathers them sequentially.',
    },
    {
      id: 'bs-q2',
      question: 'When does Bucket Sort achieve its O(n + k) best and average time complexity?',
      options: [
        'When all elements fall into the same bucket',
        'When elements are uniformly distributed across the k buckets',
        'When the array is reverse-sorted',
        'Only when n is a power of 2',
      ],
      correctIndex: 1,
      explanation:
        'Uniform distribution keeps each bucket very small (~n/k items), so sorting individual buckets takes O(1) amortized time per element.',
    },
    {
      id: 'bs-q3',
      question: 'What is the worst-case time complexity of Bucket Sort using Insertion Sort per bucket, and why?',
      options: [
        'O(n log n), because buckets split evenly',
        'O(n²), when all n elements land in a single bucket',
        'O(n), because Insertion Sort is always linear',
        'O(log n), because only one bucket is scanned',
      ],
      correctIndex: 1,
      explanation:
        'If skewed data places every element into one bucket, Insertion Sort must sort all n items inside that bucket, taking O(n²) time.',
    },
    {
      id: 'bs-q4',
      question: 'Using 5 range buckets of width 20 (0–19, 20–39, 40–59, 60–79, 80–99), which bucket receives the number 63?',
      options: [
        'Bucket 1 (20–39)',
        'Bucket 2 (40–59)',
        'Bucket 3 (60–79)',
        'Bucket 4 (80–99)',
      ],
      correctIndex: 2,
      explanation:
        'Integer division 63 / 20 equals 3, placing 63 into Bucket 3 (range 60–79).',
    },
    {
      id: 'bs-q5',
      question: 'Why is Insertion Sort commonly chosen in C to sort individual buckets in Bucket Sort?',
      options: [
        'It has the fastest O(1) worst-case complexity',
        'It has very low overhead, is in-place, and is fast on small or nearly-sorted buckets',
        'It avoids using any loops',
        'It requires O(n²) extra memory',
      ],
      correctIndex: 1,
      explanation:
        'Buckets are small, and Insertion Sort excels on small arrays with minimal memory overhead while keeping Bucket Sort stable.',
    },
  ],
  'kmp-search': [
    {
      id: 'kmp-q1',
      question: 'What is the main purpose of the LPS (Longest Prefix Suffix) table in KMP?',
      options: [
        'To sort characters in the pattern alphabetically before searching',
        'To tell KMP how far to shift the pattern on a mismatch without re-scanning matched text',
        'To count how many times each letter appears in the text',
        'To store the starting indices of all matches in the text',
      ],
      correctIndex: 1,
      explanation:
        'LPS records the longest proper prefix of pattern[0..k] that is also a suffix, letting KMP reuse already-matched characters and never move text pointer i backward.',
    },
    {
      id: 'kmp-q2',
      question: 'What is the LPS array for the pattern "ABABC"?',
      options: [
        '[0, 0, 1, 2, 0]',
        '[0, 1, 2, 3, 0]',
        '[0, 0, 1, 1, 2]',
        '[1, 0, 1, 2, 0]',
      ],
      correctIndex: 0,
      explanation:
        'Index 0 ("A"): 0. Index 1 ("AB"): 0. Index 2 ("ABA"): "A" matches -> 1. Index 3 ("ABAB"): "AB" matches -> 2. Index 4 ("ABABC"): no prefix ends with C -> 0.',
    },
    {
      id: 'kmp-q3',
      question: 'What is the time complexity of KMP Search for a text of length n and a pattern of length m?',
      options: ['O(n · m)', 'O(n + m)', 'O(n log m)', 'O(m²)'],
      correctIndex: 1,
      explanation:
        'Computing the LPS table takes O(m) time and scanning the text takes O(n) time because i never decreases and j falls back amortized O(1) times per step.',
    },
    {
      id: 'kmp-q4',
      question: 'During search, suppose j = 4 characters have matched ("ABAB") and text[i] mismatches pattern[4]. Given lps[3] = 2, what happens next?',
      options: [
        'i resets back by 4 positions and j resets to 0',
        'j updates to lps[3] = 2 while i stays at the current text position',
        'Both i and j reset to 0',
        'The algorithm terminates immediately',
      ],
      correctIndex: 1,
      explanation:
        'Because the last 2 characters matched ("AB") also equal the first 2 characters of the pattern, KMP sets j = lps[3] = 2 and compares text[i] with pattern[2] next.',
    },
    {
      id: 'kmp-q5',
      question: 'After KMP finds a complete match (j == M) at text position i - M, how does it continue looking for overlapping matches?',
      options: [
        'It shifts the pattern completely past the match by setting j = 0',
        'It sets j = lps[M - 1] so any overlapping suffix-prefix is preserved',
        'It restarts from i = 0',
        'It removes the matched substring from the text',
      ],
      correctIndex: 1,
      explanation:
        'Setting j = lps[M - 1] allows KMP to immediately detect overlapping matches (for example, finding "ABA" twice in "ABABA") without backtracking i.',
    },
  ],
  'fibonacci-search': [
    {
      id: 'fib-q1',
      question: 'What prerequisite must the input array satisfy before running Fibonacci Search?',
      options: [
        'The array length must be a Fibonacci number',
        'The array must be sorted in ascending order',
        'All values must be distinct prime numbers',
        'The array must contain only positive single-digit numbers',
      ],
      correctIndex: 1,
      explanation:
        'Like Binary Search, Fibonacci Search compares arr[i] against x to discard everything left or right of i, which requires the array to be sorted.',
    },
    {
      id: 'fib-q2',
      question: 'How does Fibonacci Search differ from Binary Search when splitting the search interval?',
      options: [
        'It uses only addition and subtraction (Fibonacci numbers) instead of division by 2',
        'It searches from right to left linearly',
        'It requires O(n) extra memory for a Fibonacci table',
        'It runs in O(n) worst-case time',
      ],
      correctIndex: 0,
      explanation:
        'Fibonacci Search avoids division operators by stepping down consecutive Fibonacci numbers (fibMMm2, fibMMm1, fibM) with subtraction.',
    },
    {
      id: 'fib-q3',
      question: 'For an array of length n = 11, what is the initial smallest Fibonacci number fibM >= n?',
      options: ['8', '11', '13', '21'],
      correctIndex: 2,
      explanation:
        'The Fibonacci sequence is 0, 1, 1, 2, 3, 5, 8, 13... Since 8 < 11, the loop stops at fibM = 13 (with fibMMm1 = 8, fibMMm2 = 5).',
    },
    {
      id: 'fib-q4',
      question: 'When arr[i] < target during Fibonacci Search, how do the Fibonacci variables and offset update?',
      options: [
        'fibM steps down by 2 (fibM = fibMMm2) and offset stays unchanged',
        'fibM steps down by 1 (fibM = fibMMm1) and offset updates to i',
        'offset resets to -1 and fibM doubles',
        'The search immediately returns -1',
      ],
      correctIndex: 1,
      explanation:
        'All elements up to index i are too small, so we discard the left portion by setting offset = i and stepping down 1 Fibonacci level (fibM = fibMMm1).',
    },
    {
      id: 'fib-q5',
      question: 'What are the worst-case time and auxiliary space complexities of Fibonacci Search?',
      options: [
        'O(n) time and O(n) space',
        'O(log n) time and O(1) space',
        'O(log n) time and O(log n) space',
        'O(n log n) time and O(1) space',
      ],
      correctIndex: 1,
      explanation:
        'Each probe shrinks the search range exponentially in O(log n) steps while storing only a handful of scalar variables in O(1) space.',
    },
  ],
};
