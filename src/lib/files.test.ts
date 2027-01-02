import { describe, expect, it } from 'vitest';
import { slugify } from './files';

describe('slugify', () => {
  it.each([
    ['Oposición Administrativo 2027', 'oposicion-administrativo-2027'],
    ['Oposicio\u0301n', 'oposicion'],
    [' ¡Hola, mundo! ', 'hola-mundo'],
    ['Tema 1 /  Bloque_B', 'tema-1-bloque-b'],
    ['', 'export'],
    ['¿?', 'export'],
  ])('convierte "%s" en "%s"', (name, expected) => {
    expect(slugify(name)).toBe(expected);
  });

  it('conserva los primeros 50 caracteres del nombre normalizado', () => {
    const prefix = 'a'.repeat(50);
    expect(slugify(prefix)).toBe(prefix);
    expect(slugify(prefix + 'b'.repeat(50))).toBe(prefix);
  });

  it('no termina en guion al truncar', () => expect(slugify('a'.repeat(49) + ' b')).toBe('a'.repeat(49)));
});
