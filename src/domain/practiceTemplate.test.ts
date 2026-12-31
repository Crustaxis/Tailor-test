import { describe, expect, it } from 'vitest';
import { practiceTemplate } from './exam';

describe('practiceTemplate', () => {
  it('usa 10 preguntas por defecto y respeta el número indicado', () => {
    expect(practiceTemplate('p1', ['t1']).questionCount).toBe(10);
    expect(practiceTemplate('p1', ['t1'], 25).questionCount).toBe(25);
  });

  it('no tiene límite de tiempo ni nota de corte y usa corrección inmediata', () => {
    const template = practiceTemplate('p1', ['t1']);
    expect(template.timeLimitMinutes).toBeNull();
    expect(template.passMarkPercent).toBeNull();
    expect(template.feedback).toBe('immediate');
  });

  it('puntúa 0 para fallos y respuestas en blanco', () => {
    const template = practiceTemplate('p1', ['t1']);
    expect(template.scoring).toEqual({ correct: 1, wrong: 0, blank: 0 });
  });

  it('conserva el projectId y los topicIds recibidos', () => {
    const topicIds = ['t1', 't2'];
    const template = practiceTemplate('proyecto-42', topicIds);
    expect(template.projectId).toBe('proyecto-42');
    expect(template.topicIds).toEqual(['t1', 't2']);
  });
});
