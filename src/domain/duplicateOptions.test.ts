import { describe, expect, it } from 'vitest';
import { parseQuestionsJson } from './interchange';

describe('opciones repetidas al importar', () => {
  const repeated = { question: 'Capital de Italia', options: ['Roma', 'París', ' Roma '], answer: 0 };
  const valid = { question: 'Elige la mayúscula', options: ['A', 'a'], answer: 0 };

  it('rechaza opciones iguales tras quitar los espacios de los extremos', () => {
    const result = parseQuestionsJson(JSON.stringify([repeated]));
    expect(result.questions).toEqual([]);
    expect(result.errors).toEqual(['Pregunta 1: Hay opciones repetidas']);
  });

  it('distingue las mayúsculas de las minúsculas', () => {
    const result = parseQuestionsJson(JSON.stringify([valid]));
    expect(result).toEqual({ questions: [valid], errors: [] });
  });

  it('descarta solo la pregunta con opciones repetidas', () => {
    const duplicate = { question: 'Elige un número', options: ['1', '1'], answer: 1 };
    const last = { question: 'Dos más dos', options: ['3', '4'], answer: 1 };
    const result = parseQuestionsJson(JSON.stringify({ questions: [valid, duplicate, last] }));
    expect(result.questions).toEqual([valid, last]);
    expect(result.errors).toEqual(['Pregunta 2: Hay opciones repetidas']);
  });
});
