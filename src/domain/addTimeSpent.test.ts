import { describe, expect, it } from 'vitest';
import { addTimeSpent, buildAttempt, practiceTemplate } from './exam';
import { seededRng } from './random';
import { makeQuestion } from '../test/fixtures';

const questions = Array.from({ length: 3 }, (_, i) => makeQuestion('t1', i));

function makeAttempt() {
  return buildAttempt({ ...practiceTemplate('p1', ['t1'], 3) }, questions, {
    rng: seededRng(1),
    now: 0,
  });
}

describe('addTimeSpent', () => {
  it('suma los milisegundos a la pregunta indicada y acumula', () => {
    const once = addTimeSpent(makeAttempt(), 1, 1500);
    expect(once.items.map((item) => item.timeSpentMs)).toEqual([0, 1500, 0]);

    const twice = addTimeSpent(once, 1, 500);
    expect(twice.items.map((item) => item.timeSpentMs)).toEqual([0, 2000, 0]);
  });

  it('no cambia las otras preguntas ni el intento original', () => {
    const attempt = makeAttempt();
    const before = structuredClone(attempt);
    const updated = addTimeSpent(attempt, 1, 1500);

    expect(attempt).toEqual(before);
    expect(updated.items[0]).toBe(attempt.items[0]);
    expect(updated.items[2]).toBe(attempt.items[2]);
    expect(updated).toEqual({
      ...before,
      items: before.items.map((item, i) => (i === 1 ? { ...item, timeSpentMs: 1500 } : item)),
    });
  });

  it.each([0, -100])('con %d ms devuelve el mismo intento', (ms) => {
    const attempt = makeAttempt();
    expect(addTimeSpent(attempt, 1, ms)).toBe(attempt);
  });
});
