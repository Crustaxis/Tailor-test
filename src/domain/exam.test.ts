import { describe, expect, it } from 'vitest';
import {
  addTimeSpent,
  answerItem,
  attemptDeadline,
  attemptTimeSpent,
  buildAttempt,
  eligibleQuestions,
  finishAttempt,
  pickQuestions,
  practiceTemplate,
  scoreItems,
  toggleFlag,
  wrongQuestionIds,
} from './exam';
import { seededRng } from './random';
import { makeQuestion } from '../test/fixtures';
import type { AttemptItem } from './types';

const bank = [
  ...Array.from({ length: 20 }, (_, i) => makeQuestion('t1', i)),
  ...Array.from({ length: 3 }, (_, i) => makeQuestion('t2', i)),
];

describe('pickQuestions', () => {
  it('reparte entre temas aunque uno tenga muchas más preguntas', () => {
    const picked = pickQuestions(bank, 6, seededRng(1));
    expect(picked).toHaveLength(6);
    expect(picked.filter((q) => q.topicId === 't2')).toHaveLength(3);
  });

  it('no repite preguntas y no pasa del banco disponible', () => {
    const picked = pickQuestions(bank, 100, seededRng(2));
    expect(picked).toHaveLength(bank.length);
    expect(new Set(picked.map((q) => q.id)).size).toBe(bank.length);
  });
});

describe('buildAttempt', () => {
  it('filtra por temas de la plantilla', () => {
    const attempt = buildAttempt(practiceTemplate('p1', ['t2'], 10), bank, { rng: seededRng(3) });
    expect(attempt.items).toHaveLength(3);
    expect(attempt.items.every((i) => i.topicId === 't2')).toBe(true);
  });

  it('mantiene la respuesta correcta al barajar opciones', () => {
    const attempt = buildAttempt(practiceTemplate('p1', [], 23), bank, { rng: seededRng(4) });
    for (const item of attempt.items) {
      expect(item.options.some((o) => o.id === item.correctOptionId)).toBe(true);
    }
  });

  it('es reproducible con la misma semilla', () => {
    const a = buildAttempt(practiceTemplate('p1', [], 5), bank, { rng: seededRng(9), now: 0 });
    const b = buildAttempt(practiceTemplate('p1', [], 5), bank, { rng: seededRng(9), now: 0 });
    expect(a.items.map((i) => i.questionId)).toEqual(b.items.map((i) => i.questionId));
  });
});

describe('scoreItems', () => {
  const item = (answer: string | null): AttemptItem => ({
    questionId: 'q',
    topicId: 't',
    stem: 's',
    options: [],
    correctOptionId: 'ok',
    explanation: '',
    answerOptionId: answer,
    flagged: false,
    timeSpentMs: 0,
  });

  it('aplica penalización por fallo (estilo oposición -1/3)', () => {
    const items = [item('ok'), item('ok'), item('ok'), item('bad'), item(null)];
    const r = scoreItems(items, { correct: 1, wrong: -1 / 3, blank: 0 }, 50);
    expect(r).toMatchObject({ correct: 3, wrong: 1, blank: 1, maxScore: 5 });
    expect(r.score).toBeCloseTo(2.67, 2);
    expect(r.percent).toBeCloseTo(53.4, 1);
    expect(r.passed).toBe(true);
  });

  it('sin nota de corte, passed es null', () => {
    expect(scoreItems([item('ok')], { correct: 1, wrong: 0, blank: 0 }).passed).toBeNull();
  });
});

describe('answerItem / finishAttempt', () => {
  it('en corrección inmediata no deja cambiar la respuesta', () => {
    let attempt = buildAttempt(practiceTemplate('p1', [], 1), bank, { rng: seededRng(5) });
    const [first, second] = attempt.items[0]!.options;
    attempt = answerItem(attempt, 0, first!.id);
    attempt = answerItem(attempt, 0, second!.id);
    expect(attempt.items[0]!.answerOptionId).toBe(first!.id);
  });

  it('al terminar calcula el resultado y bloquea respuestas', () => {
    let attempt = buildAttempt({ ...practiceTemplate('p1', [], 2), feedback: 'end' }, bank, {
      rng: seededRng(6),
    });
    attempt = answerItem(attempt, 0, attempt.items[0]!.correctOptionId);
    attempt = finishAttempt(attempt, 1000);
    expect(attempt.result).toMatchObject({ correct: 1, blank: 1 });
    const after = answerItem(attempt, 1, attempt.items[1]!.correctOptionId);
    expect(after.items[1]!.answerOptionId).toBeNull();
  });
});

describe('wrongQuestionIds', () => {
  it('devuelve solo las preguntas falladas, en orden, una vez terminado el intento', () => {
    let attempt = buildAttempt(practiceTemplate('p1', [], 4), bank, { rng: seededRng(10) });
    const { items } = attempt;
    const wrongOption = (item: AttemptItem) => item.options.find((o) => o.id !== item.correctOptionId)!.id;
    attempt = answerItem(attempt, 0, wrongOption(items[0]!));
    attempt = answerItem(attempt, 1, items[1]!.correctOptionId);
    // La tercera pregunta queda en blanco.
    attempt = answerItem(attempt, 3, wrongOption(items[3]!));

    expect(wrongQuestionIds(attempt)).toEqual([]);
    expect(wrongQuestionIds(finishAttempt(attempt))).toEqual([items[0]!.questionId, items[3]!.questionId]);
  });

  it('devuelve una lista vacía si no hay fallos', () => {
    const attempt = buildAttempt(practiceTemplate('p1', [], 2), bank);
    const answered = answerItem(attempt, 0, attempt.items[0]!.correctOptionId);
    expect(wrongQuestionIds(finishAttempt(answered))).toEqual([]);
  });
});

describe('attemptTimeSpent', () => {
  it('suma el tiempo de cada pregunta', () => {
    let attempt = buildAttempt(practiceTemplate('p1', [], 3), bank, { rng: seededRng(7) });
    attempt = addTimeSpent(attempt, 0, 30_000);
    attempt = addTimeSpent(attempt, 1, 45_000);
    attempt = addTimeSpent(attempt, 0, 15_000);
    expect(attemptTimeSpent(attempt)).toBe(90_000);
  });

  it('no cuenta el tiempo con la app cerrada', () => {
    let attempt = buildAttempt(practiceTemplate('p1', [], 2), bank, { rng: seededRng(8) });
    attempt = addTimeSpent(attempt, 0, 60_000);
    // Se termina un día después de empezar, pero solo se dedicó 1 minuto.
    attempt = finishAttempt({ ...attempt, startedAt: 0 }, 24 * 60 * 60_000);
    expect(attemptTimeSpent(attempt)).toBe(60_000);
  });

  it('es 0 si no se ha dedicado tiempo', () => {
    const attempt = buildAttempt(practiceTemplate('p1', [], 2), bank, { rng: seededRng(9) });
    expect(attemptTimeSpent(attempt)).toBe(0);
  });
});

describe('toggleFlag', () => {
  it('marca una pregunta sin marcar, la desmarca al repetir y no toca las demás', () => {
    const initial = buildAttempt(practiceTemplate('p1', [], 3), bank, { rng: seededRng(11) });
    expect(initial.items.map((item) => item.flagged)).toEqual([false, false, false]);

    const flagged = toggleFlag(initial, 1);
    expect(flagged.items.map((item) => item.flagged)).toEqual([false, true, false]);
    expect(flagged.items[0]).toEqual(initial.items[0]);
    expect(flagged.items[2]).toEqual(initial.items[2]);

    const unflagged = toggleFlag(flagged, 1);
    expect(unflagged.items.map((item) => item.flagged)).toEqual([false, false, false]);
    expect(unflagged.items[0]).toEqual(initial.items[0]);
    expect(unflagged.items[2]).toEqual(initial.items[2]);
  });
});

describe('attemptDeadline', () => {
  it('devuelve null cuando el intento no tiene límite de tiempo', () => {
    expect(attemptDeadline({ startedAt: 1_000, timeLimitMinutes: null })).toBeNull();
  });

  it('suma los minutos al inicio en milisegundos', () => {
    expect(attemptDeadline({ startedAt: 1_000, timeLimitMinutes: 90 })).toBe(1_000 + 90 * 60_000);
  });
});

describe('eligibleQuestions', () => {
  it('con topicIds vacío devuelve todas las preguntas', () => {
    expect(eligibleQuestions({ topicIds: [] }, bank)).toEqual(bank);
  });

  it('filtra por los temas indicados', () => {
    const eligible = eligibleQuestions({ topicIds: ['t2'] }, bank);
    expect(eligible).toHaveLength(3);
    expect(eligible.every((q) => q.topicId === 't2')).toBe(true);
  });
});
