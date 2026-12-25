import { describe, expect, it } from 'vitest';
import { buildGenerationPrompt, MAX_MATERIAL_CHARS, type GenerationRequest } from './prompt';

describe('buildGenerationPrompt', () => {
  const request: GenerationRequest = {
    topic: { name: 'Geografía física', kind: 'knowledge', material: 'Los ríos de Europa' },
    count: 17,
    difficulty: 'mixed',
    optionsPerQuestion: 4,
    language: 'portugués',
  };

  it('incluye el tema, la cantidad de preguntas y el idioma solicitado', () => {
    const prompt = buildGenerationPrompt(request);
    expect(prompt).toContain('Geografía física');
    expect(prompt).toContain('17 preguntas');
    expect(prompt).toContain('portugués');
  });

  it.each([
    [3, '(A, B, C)'],
    [4, '(A, B, C, D)'],
    [6, '(A, B, C, D, E, F)'],
  ] as const)('enumera solo las letras de las %i opciones', (optionsPerQuestion, letters) => {
    expect(buildGenerationPrompt({ ...request, optionsPerQuestion })).toContain(letters);
  });

  it('conserva el último carácter permitido y recorta solo el exceso', () => {
    const material = 'x'.repeat(MAX_MATERIAL_CHARS - 1) + 'Ω';
    const topic = { ...request.topic, material };
    const exact = buildGenerationPrompt({ ...request, topic });
    expect(exact).toContain(material);
    expect(exact).not.toContain('(recortado)');

    const longer = buildGenerationPrompt({ ...request, topic: { ...topic, material: material + 'Z' } });
    expect(longer).toContain(material);
    expect(longer).not.toContain('ΩZ');
    expect(longer).toContain('(recortado)');
  });
});
