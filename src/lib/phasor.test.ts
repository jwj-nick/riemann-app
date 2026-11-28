import { describe, expect, it } from 'vitest';
import { etaHalf } from '../components/viz/PhasorSum';

describe('화살표 합 η(½+it) (mpmath altzeta 대조)', () => {
  it('영점에서 0, 아닌 곳에서 mpmath 값', () => {
    const m = (t: number) => Math.hypot(...etaHalf(t));
    expect(m(14.134725)).toBeLessThan(1e-4);
    expect(m(21.02204)).toBeLessThan(1e-4);
    expect(m(10)).toBeCloseTo(1.3375258, 4);
    expect(m(30)).toBeCloseTo(1.1970397, 4);
  });
});
