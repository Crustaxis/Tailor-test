import { describe, expect, it } from 'vitest';
import { formatNumber } from './format';

describe('formatNumber', () => {
  it('usa la coma decimal sin añadir ceros innecesarios', () => {
    expect(formatNumber(10)).toBe('10');
    expect(formatNumber(7.5)).toBe('7,5');
    expect(formatNumber(-0.33)).toBe('-0,33');
  });

  it('redondea a dos decimales y separa los millares con un punto', () => {
    expect(formatNumber(0.333)).toBe('0,33');
    expect(formatNumber(12345)).toBe('12.345');
    expect(formatNumber(12345.679)).toBe('12.345,68');
  });
});
