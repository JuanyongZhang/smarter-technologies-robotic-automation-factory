type Resolution = 'STANDARD' | 'SPECIAL' | 'REJECTED'

function sort(width: number, height: number, length: number, mass: number): Resolution {
  const bulky = (width * height * length) >= 1_000_000 || [width, height, length].some(d => d >= 150);
  const heavy = mass >= 20;
  const conditions = new Map<Resolution, boolean>([
    ['REJECTED', bulky && heavy],
    ['SPECIAL', bulky || heavy],
    ['STANDARD', !bulky && !heavy],
  ]);
  for (const [resolution, match] of conditions) {
    if (match) return resolution;
  }
  return 'STANDARD';
}


function main() {
  const assert = (actual: string, expected: string, label: string) => {
    const pass = actual === expected;
    console.log(`${pass ? '✓' : '✗'} ${label}: got "${actual}", expected "${expected}"`);
  };

  // STANDARD — not bulky, not heavy
  {
    assert(sort(10, 10, 10, 5), 'STANDARD', 'small and light');
    assert(sort(100, 100, 99, 19), 'STANDARD', 'just under both thresholds');
    assert(sort(1, 1, 1, 1), 'STANDARD', 'minimal package');
  }

  // SPECIAL — bulky only (volume >= 1,000,000)
  {
    assert(sort(100, 100, 100, 10), 'SPECIAL', 'bulky by volume, not heavy');
    assert(sort(200, 1, 1, 5), 'SPECIAL', 'bulky by single dimension >= 150');
    assert(sort(150, 1, 1, 19), 'SPECIAL', 'dimension exactly 150, mass just under 20');
  }

  // SPECIAL — heavy only (mass >= 20)
  {
    assert(sort(10, 10, 10, 20), 'SPECIAL', 'heavy, not bulky');
    assert(sort(1, 1, 1, 100), 'SPECIAL', 'very heavy, tiny package');
  }

  // REJECTED — both bulky and heavy
  {
    assert(sort(100, 100, 100, 20), 'REJECTED', 'bulky by volume and heavy');
    assert(sort(200, 200, 200, 50), 'REJECTED', 'very bulky and very heavy');
    assert(sort(150, 1, 1, 20), 'REJECTED', 'dimension exactly 150 and mass exactly 20');
  }

  // Edge cases — exact boundary values
  {
    assert(sort(100, 100, 100, 19), 'SPECIAL', 'volume exactly 1,000,000, mass 19 (bulky only)');
    assert(sort(99, 100, 100, 20), 'SPECIAL', 'volume 990,000 < threshold, mass 20 (heavy only)');
    assert(sort(100, 100, 100, 20), 'REJECTED', 'volume exactly 1,000,000 and mass exactly 20');
    assert(sort(0, 0, 0, 0), 'STANDARD', 'zero dimensions and mass');
  }
}

main();
