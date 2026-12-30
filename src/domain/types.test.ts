import { describe, expect, it } from 'vitest';
import { makeQuestion } from '../test/fixtures';
import { questionSchema } from './types';

describe('questionSchema', () => {
  const question = makeQuestion('tema', 1);
  const image = 'data:image/png;base64,AAAA';

  it('acepta una pregunta válida', () => {
    expect(questionSchema.safeParse(question).success).toBe(true);
  });

  it('rechaza una respuesta correcta que no figura entre las opciones', () => {
    const result = questionSchema.safeParse({ ...question, correctOptionId: 'otra' });
    expect(result.error?.issues[0]?.path).toEqual(['correctOptionId']);
  });

  it('solo acepta un enunciado vacío si hay una imagen', () => {
    const empty = { ...question, stem: '' };
    expect(questionSchema.safeParse(empty).error?.issues[0]?.path).toEqual(['stem']);
    expect(questionSchema.safeParse({ ...empty, image }).success).toBe(true);
  });

  it('exige texto o imagen en cada opción', () => {
    const item = makeQuestion('tema', 2);
    const last = item.options.at(-1)!;
    last.text = '   ';
    expect(questionSchema.safeParse(item).error?.issues[0]?.path).toEqual(['options']);
    last.image = image;
    expect(questionSchema.safeParse(item).success).toBe(true);
  });
});
