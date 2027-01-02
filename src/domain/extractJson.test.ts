import { describe, expect, it } from 'vitest';
import { extractJson, parseQuestionsJson } from './interchange';

const question = { question: '¿Qué es 2 + 2?', options: ['3', '4'], answer: 1 };
const payload = JSON.stringify({ questions: [question] });
const array = JSON.stringify([question]);

describe('extractJson', () => {
  it('recupera las preguntas después de una cita entre corchetes', () => {
    const raw = 'Note [1]: here are your questions ' + payload;
    expect(extractJson(raw)).toBe(payload);
    expect(parseQuestionsJson(raw)).toEqual({ questions: [question], errors: [] });
  });

  it('prueba candidatos posteriores con llaves o corchetes', () => {
    const raw = 'Texto {sin JSON} [otra nota]: ' + array;
    expect(extractJson(raw)).toBe(array);
    expect(parseQuestionsJson(raw)).toEqual({ questions: [question], errors: [] });
  });

  it('mantiene la prioridad del bloque cercado', () => {
    const raw = 'Nota [1]:\n```json\n' + payload + '\n```\nFin {nota}';
    expect(extractJson(raw)).toBe(payload);
    expect(parseQuestionsJson(raw)).toEqual({ questions: [question], errors: [] });
    expect(extractJson('Nota: ```json\n{roto}\n``` ' + payload)).toBe('{roto}');
  });

  it('conserva un primer candidato válido y los caracteres de las cadenas JSON', () => {
    expect(extractJson('Nota [1,2] fin')).toBe('[1,2]');
    const withBrackets = JSON.stringify([{ ...question, question: 'Texto [a] y {b}' }]);
    expect(extractJson('Nota: ' + withBrackets + ' fin')).toBe(withBrackets);
  });

  it('recupera el candidato sin confundir comillas escapadas ni cierres dentro de cadenas', () => {
    const escaped = JSON.stringify({ questions: [{ ...question, question: 'Texto "}" [a] y \\ "cita"' }] });
    expect(extractJson('[1] nota: ' + escaped)).toBe(escaped);
    expect(parseQuestionsJson('[1] nota: ' + escaped).errors).toEqual([]);
  });

  it('conserva el orden y las porciones originales al buscar candidatos', () => {
    expect(extractJson('Nota {roto} ' + array + ' fin')).toBe(array);
    expect(extractJson('Nota [1] ' + payload + ' fin')).toBe(payload);
    expect(extractJson('Nota [1,2] luego {"otro":true}')).toBe('[1,2]');
    expect(extractJson('Nota {"preguntas":[]} luego {"questions":[]}')).toBe('{"questions":[]}');
  });

  it('mantiene el error en un texto largo con corchetes inválidos', () => {
    const raw = '['.repeat(50_000) + '!' + ']'.repeat(50_000);
    expect(extractJson(raw)).toBe(raw);
    expect(parseQuestionsJson(raw).errors).toEqual(['El texto no es un JSON válido.']);
  });

  it('conserva el error original cuando no hay un candidato válido', () => {
    expect(extractJson('  texto sin JSON  ')).toBe('texto sin JSON');
    expect(extractJson('Nota [sin JSON] fin')).toBe('[sin JSON]');
    for (const raw of ['texto sin JSON', 'Nota [sin JSON] fin', 'Nota {sin JSON']) {
      expect(parseQuestionsJson(raw)).toEqual({ questions: [], errors: ['El texto no es un JSON válido.'] });
    }
  });
});
