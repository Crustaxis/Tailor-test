import { describe, expect, it } from 'vitest';
import { resolveAnswerIndex } from './interchange';

describe('numeric answers', () => {
  it('matches numeric option text before interpreting a string as an index', () => {
    expect(resolveAnswerIndex('30', ['15', '25', '30', '35'])).toBe(2);
    expect(resolveAnswerIndex('2', ['1', '2', '3'])).toBe(1);
  });

  it('still accepts positional strings and numeric indices', () => {
    expect(resolveAnswerIndex('0', ['París', 'Roma'])).toBe(0);
    expect(resolveAnswerIndex(2, ['1', '2', '3'])).toBe(2);
    expect(resolveAnswerIndex('9', ['1', '2', '3'])).toBeNull();
  });
});
