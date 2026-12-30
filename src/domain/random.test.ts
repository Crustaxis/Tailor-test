import { describe, expect, it } from 'vitest';
import { seededRng, shuffle } from './random';

describe('seededRng', () => {
  it('reproduce la secuencia con la misma semilla y genera valores en [0, 1)', () => {
    const sequence = (seed: number) => Array.from({ length: 100 }, seededRng(seed));
    const values = sequence(42);

    expect(values).toEqual(sequence(42));
    expect(values).not.toEqual(sequence(43));
    for (const value of values) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });
});

describe('shuffle', () => {
  it('devuelve una copia con los mismos elementos y no modifica el original', () => {
    const items = ['a', 'b', 'a', 'c'];
    const shuffled = shuffle(items, () => 0);

    expect(shuffled).not.toBe(items);
    expect(items).toEqual(['a', 'b', 'a', 'c']);
    expect(shuffled).not.toEqual(items);
    expect([...shuffled].sort()).toEqual([...items].sort());
  });

  it('repite el orden al reiniciar la misma semilla', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8];
    expect(shuffle(items, seededRng(42))).toEqual(shuffle(items, seededRng(42)));
  });
});
