import { db } from '../data/db';
import { repo } from '../data/repo';
import { buildAttempt, type TemplateForAttempt } from '../domain/exam';

/**
 * Crea y guarda un intento, limitado a las preguntas indicadas si se pasan sus ids.
 * Devuelve el id del intento, o lanza un error legible si no hay preguntas.
 */
export async function startExam(template: TemplateForAttempt, questionIds?: readonly string[]): Promise<string> {
  const questions = questionIds === undefined
    ? await db.questions.where('projectId').equals(template.projectId).toArray()
    : await db.questions.where('id').anyOf(questionIds).and((q) => q.projectId === template.projectId).toArray();
  const attempt = buildAttempt(template, questions);
  if (attempt.items.length === 0) {
    if (questionIds !== undefined) {
      throw new Error('Las preguntas seleccionadas ya no están disponibles en el banco.');
    }
    throw new Error('No hay preguntas en los temas seleccionados. Añade o genera preguntas primero.');
  }
  await repo.saveAttempt(attempt);
  return attempt.id;
}
