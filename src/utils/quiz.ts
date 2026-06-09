import type { Course, Question, Section } from '../types'
import { shuffle } from './shuffle'

export const SESSION_SIZE = 15

export function pickRandomQuestions(questions: Question[], count: number): Question[] {
  return shuffle(questions).slice(0, Math.min(count, questions.length))
}

export function getScore(
  answers: Record<string, string>,
  questions: Question[],
): number {
  return questions.filter((q) => answers[q.id] === q.correctOptionId).length
}

export function getSectionForQuestion(
  question: Question,
  course: Course,
): Section | undefined {
  return course.sections.find((s) => s.id === question.sectionId)
}

export function getEncouragingMessage(score: number, total: number): string {
  const ratio = score / total
  if (ratio === 1) return 'Parfait ! Tu es une vraie experte en biologie ! 🌸'
  if (ratio >= 0.8) return 'Bravo ! Tu maîtrises super bien le cours ! ✨'
  if (ratio >= 0.6) return 'Bien joué ! Continue comme ça, tu progresses ! 💪'
  if (ratio >= 0.4) return 'Pas mal ! Relis le cours et réessaie ! 📚'
  return 'Courage ! Chaque essai te rend plus forte ! 🌱'
}
