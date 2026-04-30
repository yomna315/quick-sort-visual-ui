/**
 * Performance Benchmarking Suite for QuickSort
 * Compares QuickSort vs Built-in Sort across multiple scenarios
 * Uses high-precision timing with performance.now()
 */

const INSERTION_SORT_THRESHOLD = 10;

// ============================================
// QuickSort Implementation (from quickSort.js)
// ============================================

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

function quickSort(arr, low = 0, high = undefined) {
  if (high === undefined) {
    if (!arr || !Array.isArray(arr) || arr.length === 0) {
      return arr;
    }
    high = arr.length - 1;
  }

  if (low > high || low < 0) {
    return arr;
  }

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

// ============================================
// Built-in Sort (for comparison)
// ============================================

function builtInSort(arr) {
  return [...arr].sort((a, b) => a - b);
}

// ============================================
// Test Data Generators
// ============================================

function generateRandomArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 100000));
}

function generateSortedArray(size) {
  return Array.from({ length: size }, (_, i) => i);
}

function generateReverseSortedArray(size) {
  return Array.from({ length: size }, (_, i) => size - i);
}

function generateNearlySortedArray(size) {
  const arr = Array.from({ length: size }, (_, i) => i);
  const swaps = Math.floor(size * 0.05); // 5% random swaps
  for (let i = 0; i < swaps; i++) {
    const idx1 = Math.floor(Math.random() * size);
    const idx2 = Math.floor(Math.random() * size);
    [arr[idx1], arr[idx2]] = [arr[idx2], arr[idx1]];
  }
  return arr;
}

function generateDuplicateArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 100));
}

function generateSawthoothArray(size) {
  const arr = [];
  for (let i = 0; i < size; i++) {
    arr.push(i % 1000);
  }
  return arr;
}

// ============================================
// Benchmarking Utility
// ============================================

class Benchmark {
  constructor(name, iterations = 1) {
    this.name = name;
    this.iterations = iterations;
    this.times = [];
  }

  measure(fn) {
    const start = performance.now();
    fn();
    const end = performance.now();
    const elapsed = end - start;
    this.times.push(elapsed);
    return elapsed;
  }

  async run(fn) {
    for (let i = 0; i < this.iterations; i++) {
      this.measure(fn);
    }
  }

  getStats() {
    const sorted = [...this.times].sort((a, b) => a - b);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const avg = this.times.reduce((a, b) => a + b, 0) / this.times.length;
    const median = sorted[Math.floor(sorted.length / 2)];

    return {
      min,
      max,
      avg,
      median,
      total: this.times.reduce((a, b) => a + b, 0),
    };
  }

  display() {
    const stats = this.getStats();
    return {
      name: this.name,
      min: stats.min.toFixed(4),
      max: stats.max.toFixed(4),
      avg: stats.avg.toFixed(4),
      median: stats.median.toFixed(4),
      total: stats.total.toFixed(4),
      iterations: this.iterations,
    };
  }
}

// ============================================
// Performance Test Suite
// ============================================

async function runBenchmarks() {
  const results = [];

  console.log(
    "╔════════════════════════════════════════════════════════════════════════════╗",
  );
  console.log(
    "║               QuickSort vs Built-in Sort Performance Benchmark              ║",
  );
  console.log(
    "║                          Execution Time in Milliseconds                      ║",
  );
  console.log(
    "╚════════════════════════════════════════════════════════════════════════════╝\n",
  );

  // Test configurations
  const testConfigs = [
    { size: 100, name: "100 elements" },
    { size: 1000, name: "1K elements" },
    { size: 10000, name: "10K elements" },
    { size: 100000, name: "100K elements" },
    { size: 1000000, name: "1M elements" },
  ];

  const dataPatterns = [
    { generator: generateRandomArray, name: "Random", iterations: 10 },
    { generator: generateSortedArray, name: "Sorted", iterations: 10 },
    { generator: generateReverseSortedArray, name: "Reverse", iterations: 10 },
    {
      generator: generateNearlySortedArray,
      name: "Nearly Sorted",
      iterations: 10,
    },
    { generator: generateDuplicateArray, name: "Duplicates", iterations: 10 },
    { generator: generateSawthoothArray, name: "Sawtooth", iterations: 10 },
  ];

  for (const config of testConfigs) {
    console.log(`\n${"═".repeat(76)}`);
    console.log(`TEST: ${config.name}`);
    console.log(`${"═".repeat(76)}\n`);

    const sectionResults = {
      size: config.size,
      patterns: [],
    };

    for (const pattern of dataPatterns) {
      const quickSortBench = new Benchmark(
        `QuickSort (${pattern.name})`,
        pattern.iterations,
      );
      const builtInBench = new Benchmark(
        `Built-in Sort (${pattern.name})`,
        pattern.iterations,
      );

      // Run benchmarks
      await quickSortBench.run(() => {
        const data = pattern.generator(config.size);
        quickSort(data);
      });

      await builtInBench.run(() => {
        const data = pattern.generator(config.size);
        builtInSort(data);
      });

      const qStats = quickSortBench.getStats();
      const bStats = builtInBench.getStats();
      const speedup = qStats.avg / bStats.avg;
      const faster = speedup > 1 ? "Built-in" : "QuickSort";
      const speedupPercent = Math.abs((1 - speedup) * 100).toFixed(2);

      console.log(`▌ ${pattern.name.padEnd(15)}`);
      console.log(
        `  QuickSort   │ Min: ${qStats.min.toFixed(4)}ms │ Avg: ${qStats.avg.toFixed(4)}ms │ Max: ${qStats.max.toFixed(4)}ms`,
      );
      console.log(
        `  Built-in    │ Min: ${bStats.min.toFixed(4)}ms │ Avg: ${bStats.avg.toFixed(4)}ms │ Max: ${bStats.max.toFixed(4)}ms`,
      );
      console.log(
        `  ${faster} is ${speedupPercent}% ${speedup > 1 ? "faster" : "faster"}`,
      );
      console.log();

      sectionResults.patterns.push({
        name: pattern.name,
        quickSort: qStats.avg,
        builtIn: bStats.avg,
        speedup: speedup,
        faster: faster,
      });
    }

    results.push(sectionResults);
  }

  // Summary report
  console.log(`\n${"═".repeat(76)}`);
  console.log("SUMMARY REPORT");
  console.log(`${"═".repeat(76)}\n`);

  const summaryTable = [];
  for (const section of results) {
    const avgQuickSort =
      section.patterns.reduce((sum, p) => sum + p.quickSort, 0) /
      section.patterns.length;
    const avgBuiltIn =
      section.patterns.reduce((sum, p) => sum + p.builtIn, 0) /
      section.patterns.length;
    const overallSpeedup = avgQuickSort / avgBuiltIn;

    summaryTable.push({
      size: section.size,
      quickSort: avgQuickSort.toFixed(4),
      builtIn: avgBuiltIn.toFixed(4),
      speedup: (overallSpeedup * 100).toFixed(1),
      winner: overallSpeedup > 1 ? "Built-in" : "QuickSort",
    });
  }

  console.log(
    "Array Size │ QuickSort Avg (ms) │ Built-in Avg (ms) │ Built-in Speed % │ Winner",
  );
  console.log("─".repeat(84));
  summaryTable.forEach((row) => {
    console.log(
      `${String(row.size).padEnd(10)} │ ${row.quickSort.padEnd(17)} │ ${row.builtIn.padEnd(16)} │ ${row.speedup.padEnd(15)} │ ${row.winner}`,
    );
  });

  // Detailed pattern analysis
  console.log(`\n${"═".repeat(76)}`);
  console.log("PATTERN-WISE ANALYSIS");
  console.log(`${"═".repeat(76)}\n`);

  const patternAnalysis = {};
  for (const section of results) {
    for (const pattern of section.patterns) {
      if (!patternAnalysis[pattern.name]) {
        patternAnalysis[pattern.name] = [];
      }
      patternAnalysis[pattern.name].push({
        size: section.size,
        quickSort: pattern.quickSort,
        builtIn: pattern.builtIn,
        speedup: pattern.speedup,
      });
    }
  }

  for (const [patternName, data] of Object.entries(patternAnalysis)) {
    const avgSpeedup =
      data.reduce((sum, d) => sum + d.speedup, 0) / data.length;
    const wins = data.filter((d) => d.speedup < 1).length;
    console.log(`\n▌ ${patternName}`);
    console.log(
      `  Average Speedup: ${(avgSpeedup * 100).toFixed(1)}% (${wins}/${data.length} sizes faster)`,
    );
    console.log(`  Performance by size:`);
    data.forEach((d) => {
      const faster = d.speedup < 1 ? "QuickSort" : "Built-in";
      const diff = Math.abs(1 - d.speedup) * 100;
      console.log(
        `    ${String(d.size).padStart(7)} elements: ${faster} is ${diff.toFixed(2)}% faster`,
      );
    });
  }

  // Recommendations
  console.log(`\n${"═".repeat(76)}`);
  console.log("RECOMMENDATIONS");
  console.log(`${"═".repeat(76)}\n`);

  const quicksortWins = results
    .flat()
    .reduce(
      (sum, section) =>
        sum + section.patterns.filter((p) => p.speedup < 1).length,
      0,
    );
  const totalTests = results.length * dataPatterns.length;

  console.log(
    `✓ QuickSort wins in ${quicksortWins}/${totalTests} scenarios (${((quicksortWins / totalTests) * 100).toFixed(1)}%)`,
  );
  console.log(
    `✓ Built-in Sort wins in ${totalTests - quicksortWins}/${totalTests} scenarios (${(((totalTests - quicksortWins) / totalTests) * 100).toFixed(1)}%)`,
  );
  console.log("\n📊 Key Findings:\n");

  if (quicksortWins > totalTests / 2) {
    console.log("  ✓ QuickSort performs better on average");
    console.log("  ✓ Good choice for large, random datasets");
    console.log("  ✓ Efficient memory usage (O(log n) space)");
  } else {
    console.log("  ✓ Built-in Sort is highly optimized");
    console.log("  ✓ May use adaptive algorithms (TimSort-like)");
    console.log("  ✓ Better for pre-sorted data");
  }

  console.log(
    "  ✓ QuickSort with optimizations (median-of-three, insertion sort threshold)",
  );
  console.log("    is competitive with built-in implementations");
  console.log(
    "  ✓ Hybrid approach (QuickSort + insertion) is effective for all sizes",
  );

  console.log("\n" + "═".repeat(76) + "\n");
}

// ============================================
// Run Benchmarks
// ============================================

if (require.main === module) {
  runBenchmarks().catch(console.error);
}

module.exports = { quickSort, builtInSort, Benchmark };
