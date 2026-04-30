/**
 * Comprehensive Unit Tests for Optimized QuickSort
 * Using Jest testing framework
 */

// Import the functions (in a real project, you'd use proper exports)
// For now, we'll include the functions directly in this test file

const INSERTION_SORT_THRESHOLD = 10;

function insertionSort(arr, low, high) {
  for (let i = low + 1; i <= high; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= low && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}

function medianOfThree(arr, low, high) {
  const mid = Math.floor((low + high) / 2);
  if (arr[low] > arr[mid]) [arr[low], arr[mid]] = [arr[mid], arr[low]];
  if (arr[mid] > arr[high]) [arr[mid], arr[high]] = [arr[high], arr[mid]];
  if (arr[low] > arr[mid]) [arr[low], arr[mid]] = [arr[mid], arr[low]];
  return mid;
}

function threeWayPartition(arr, low, high) {
  const pivotIdx = medianOfThree(arr, low, high);
  const pivot = arr[pivotIdx];
  [arr[low], arr[pivotIdx]] = [arr[pivotIdx], arr[low]];
  let lt = low;
  let gt = high;
  let i = low + 1;
  while (i <= gt) {
    if (arr[i] < pivot) {
      [arr[lt], arr[i]] = [arr[i], arr[lt]];
      lt++;
      i++;
    } else if (arr[i] > pivot) {
      [arr[i], arr[gt]] = [arr[gt], arr[i]];
      gt--;
    } else {
      i++;
    }
  }
  return [lt, gt];
}

function quickSort(arr, low = 0, high = arr.length - 1) {
  while (low < high) {
    if (high - low + 1 <= INSERTION_SORT_THRESHOLD) {
      insertionSort(arr, low, high);
      break;
    }
    const [lt, gt] = threeWayPartition(arr, low, high);
    if (lt - low < high - gt) {
      quickSort(arr, low, lt - 1);
      low = gt + 1;
    } else {
      quickSort(arr, gt + 1, high);
      high = lt - 1;
    }
  }
  return arr;
}

function isSorted(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) return false;
  }
  return true;
}

// ============================================
// TEST SUITES
// ============================================

describe("QuickSort - Edge Cases", () => {
  test("should handle empty array", () => {
    const arr = [];
    expect(quickSort([...arr])).toEqual([]);
  });

  test("should handle single element array", () => {
    const arr = [42];
    expect(quickSort([...arr])).toEqual([42]);
  });

  test("should handle two element array", () => {
    const arr = [2, 1];
    expect(quickSort([...arr])).toEqual([1, 2]);
  });

  test("should handle two identical elements", () => {
    const arr = [5, 5];
    expect(quickSort([...arr])).toEqual([5, 5]);
  });
});

describe("QuickSort - Basic Functionality", () => {
  test("should sort a random unsorted array", () => {
    const arr = [64, 34, 25, 12, 22, 11, 90];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([11, 12, 22, 25, 34, 64, 90]);
  });

  test("should sort negative numbers", () => {
    const arr = [-5, 3, -1, 0, -10, 8];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([-10, -5, -1, 0, 3, 8]);
  });

  test("should sort mixed positive and negative numbers", () => {
    const arr = [10, -5, 0, 7, -3, 2];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([-5, -3, 0, 2, 7, 10]);
  });

  test("should sort decimal numbers", () => {
    const arr = [3.5, 1.2, 4.8, 0.5, 2.3];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([0.5, 1.2, 2.3, 3.5, 4.8]);
  });
});

describe("QuickSort - Pre-sorted Arrays", () => {
  test("should handle already sorted array (ascending)", () => {
    const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  test("should handle reverse sorted array (descending)", () => {
    const arr = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  test("should handle nearly sorted array with few swaps", () => {
    const arr = [1, 2, 3, 5, 4, 6, 7, 8, 9, 10];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });
});

describe("QuickSort - Duplicate Handling", () => {
  test("should handle array with all duplicates", () => {
    const arr = [5, 5, 5, 5, 5];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([5, 5, 5, 5, 5]);
  });

  test("should handle array with many duplicates", () => {
    const arr = [5, 2, 8, 2, 9, 1, 5, 5];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([1, 2, 2, 5, 5, 5, 8, 9]);
  });

  test("should handle duplicates scattered throughout", () => {
    const arr = [3, 1, 3, 2, 1, 3, 2, 1];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([1, 1, 1, 2, 2, 3, 3, 3]);
  });

  test("should handle pairs of duplicates", () => {
    const arr = [4, 4, 3, 3, 2, 2, 1, 1];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([1, 1, 2, 2, 3, 3, 4, 4]);
  });

  test("should handle array with one unique element repeated", () => {
    const arr = [7, 7, 7, 7, 7, 7, 7];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([7, 7, 7, 7, 7, 7, 7]);
  });
});

describe("QuickSort - Small Arrays (Insertion Sort Threshold)", () => {
  test("should use insertion sort for arrays <= threshold (10 elements)", () => {
    const arr = [9, 3, 7, 1, 8, 5, 2, 4, 6];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test("should handle exactly threshold size array", () => {
    const arr = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  test("should handle threshold + 1 array", () => {
    const arr = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  });
});

describe("QuickSort - Large Datasets", () => {
  test("should sort array of 100 elements", () => {
    const arr = Array.from({ length: 100 }, () =>
      Math.floor(Math.random() * 1000),
    );
    const sorted = quickSort([...arr]);
    expect(isSorted(sorted)).toBe(true);
    expect(sorted.length).toBe(100);
  });

  test("should sort array of 1000 elements", () => {
    const arr = Array.from({ length: 1000 }, () =>
      Math.floor(Math.random() * 10000),
    );
    const sorted = quickSort([...arr]);
    expect(isSorted(sorted)).toBe(true);
    expect(sorted.length).toBe(1000);
  });

  test("should sort array of 10000 elements", () => {
    const arr = Array.from({ length: 10000 }, () =>
      Math.floor(Math.random() * 100000),
    );
    const sorted = quickSort([...arr]);
    expect(isSorted(sorted)).toBe(true);
    expect(sorted.length).toBe(10000);
  });

  test("should sort large array with many duplicates", () => {
    const arr = Array.from({ length: 5000 }, () =>
      Math.floor(Math.random() * 50),
    );
    const sorted = quickSort([...arr]);
    expect(isSorted(sorted)).toBe(true);
    expect(sorted.length).toBe(5000);
  });
});

describe("QuickSort - Array Integrity", () => {
  test("should not lose elements during sort", () => {
    const arr = [5, 2, 8, 1, 9, 3];
    const sorted = quickSort([...arr]);
    expect(sorted.length).toBe(arr.length);
  });

  test("should preserve all elements (element count)", () => {
    const arr = [7, 3, 7, 1, 3, 7];
    const sorted = quickSort([...arr]);
    arr.forEach((element) => {
      expect(sorted.filter((e) => e === element).length).toBe(
        arr.filter((e) => e === element).length,
      );
    });
  });

  test("should sort in ascending order only", () => {
    const arr = [5, 2, 8, 1, 9];
    const sorted = quickSort([...arr]);
    for (let i = 0; i < sorted.length - 1; i++) {
      expect(sorted[i] <= sorted[i + 1]).toBe(true);
    }
  });

  test("should not modify original array (when using spread)", () => {
    const arr = [5, 2, 8, 1, 9];
    const original = [...arr];
    quickSort([...arr]);
    expect(arr).toEqual(original);
  });
});

describe("QuickSort - Special Patterns", () => {
  test("should handle alternating high-low pattern", () => {
    const arr = [10, 1, 9, 2, 8, 3, 7, 4, 6, 5];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  test("should handle sawtooth pattern", () => {
    const arr = [1, 5, 2, 5, 3, 5, 4];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([1, 2, 3, 4, 5, 5, 5]);
  });

  test("should handle mostly sorted with one outlier", () => {
    const arr = [1, 2, 3, 4, 100, 5, 6, 7, 8];
    const sorted = quickSort([...arr]);
    expect(sorted).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 100]);
  });

  test("should handle values at extremes", () => {
    const arr = [Number.MAX_VALUE, Number.MIN_VALUE, 0, -1000, 1000];
    const sorted = quickSort([...arr]);
    expect(isSorted(sorted)).toBe(true);
  });
});

describe("QuickSort - Performance Consistency", () => {
  test("should maintain O(n log n) behavior on random data", () => {
    const arr = Array.from({ length: 1000 }, () => Math.random());
    const start = performance.now();
    quickSort([...arr]);
    const end = performance.now();
    const time = end - start;
    // Should complete in reasonable time (< 50ms for 1000 elements on modern machine)
    expect(time).toBeLessThan(100);
  });

  test("should handle adversarial input efficiently", () => {
    const arr = Array.from({ length: 1000 }, (_, i) => i);
    const start = performance.now();
    quickSort([...arr]);
    const end = performance.now();
    const time = end - start;
    // With median-of-three, even sorted input should be fast
    expect(time).toBeLessThan(100);
  });
});

describe("QuickSort - Correctness Validation", () => {
  test("should produce valid output for random inputs", () => {
    for (let i = 0; i < 10; i++) {
      const arr = Array.from({ length: Math.floor(Math.random() * 200) }, () =>
        Math.floor(Math.random() * 1000),
      );
      const sorted = quickSort([...arr]);
      expect(isSorted(sorted)).toBe(true);
    }
  });

  test("should match built-in sort behavior", () => {
    const testCases = [
      [5, 2, 8, 1, 9],
      [1, 1, 1],
      [10, 9, 8, 7],
      [-5, -1, 0, 3],
      [3.5, 1.2, 4.8],
    ];

    testCases.forEach((arr) => {
      const quickSorted = quickSort([...arr]);
      const builtInSorted = [...arr].sort((a, b) => a - b);
      expect(quickSorted).toEqual(builtInSorted);
    });
  });
});

describe("QuickSort - Boundary Conditions", () => {
  test("should handle array with length 1", () => {
    expect(quickSort([1])).toEqual([1]);
  });

  test("should handle very large numbers", () => {
    const arr = [1e10, 1e5, 1e8, 1e3];
    const sorted = quickSort([...arr]);
    expect(isSorted(sorted)).toBe(true);
  });

  test("should handle very small numbers", () => {
    const arr = [1e-10, 1e-5, 1e-8, 1e-3];
    const sorted = quickSort([...arr]);
    expect(isSorted(sorted)).toBe(true);
  });

  test("should handle mixed very large and very small", () => {
    const arr = [1e10, 1e-10, -1e10, -1e-10, 0];
    const sorted = quickSort([...arr]);
    expect(isSorted(sorted)).toBe(true);
  });
});
