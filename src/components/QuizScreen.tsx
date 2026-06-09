import { useState } from 'react'
import type { Course, Question } from '../types'
import { getSectionForQuestion } from '../utils/quiz'
import { HintPanel } from './HintPanel'
import { ProgressBar } from './ProgressBar'
import { QuestionCard } from './QuestionCard'

interface QuizScreenProps {
  studentName: string
  course: Course
  questions: Question[]
  currentIndex: number
  answers: Record<string, string>
  onAnswer: (questionId: string, optionId: string) => void
  onNext: () => void
  onRegenerate: () => void
}

export function QuizScreen({
  studentName,
  course,
  questions,
  currentIndex,
  answers,
  onAnswer,
  onNext,
  onRegenerate,
}: QuizScreenProps) {
  const [hintOpen, setHintOpen] = useState(false)
  const [showRegenModal, setShowRegenModal] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)

  const currentQuestion = questions[currentIndex]
  const selectedOptionId = currentQuestion
    ? answers[currentQuestion.id]
    : undefined
  const hasAnswer = !!selectedOptionId
  const isLast = currentIndex === questions.length - 1

  const section = currentQuestion
    ? getSectionForQuestion(currentQuestion, course)
    : undefined

  const handleSelect = (optionId: string) => {
    if (!currentQuestion) return
    onAnswer(currentQuestion.id, optionId)
    setShowFeedback(true)
  }

  const handleNext = () => {
    setShowFeedback(false)
    setHintOpen(false)
    onNext()
  }

  const handleRegenerate = () => {
    setShowRegenModal(false)
    setHintOpen(false)
    setShowFeedback(false)
    onRegenerate()
  }

  if (!currentQuestion) return null

  return (
    <div className="relative z-10 min-h-screen px-4 py-6">
      <div className="mx-auto max-w-lg">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8b7a9e]">
              Bonjour
            </p>
            <p
              className="text-lg font-bold text-[#e85d9a]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {studentName} 🌸
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowRegenModal(true)}
            className="rounded-full border-2 border-[#FFD6E8] bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#6b4c6e] transition hover:bg-[#FFF5F9]"
          >
            Nouvelle session
          </button>
        </header>

        <div className="mb-6">
          <ProgressBar current={currentIndex + 1} total={questions.length} />
        </div>

        <QuestionCard
          question={currentQuestion}
          selectedOptionId={selectedOptionId}
          onSelect={handleSelect}
          showFeedback={showFeedback}
        />

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => setHintOpen(true)}
            className="flex-1 rounded-2xl border-2 border-[#E8D9FF] bg-[#f5f0ff] px-4 py-3 font-semibold text-[#6b4c6e] transition hover:bg-[#E8D9FF]"
          >
            💡 Indice
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={!hasAnswer}
            className="flex-1 rounded-2xl bg-gradient-to-r from-[#FF8FAB] to-[#e85d9a] px-4 py-3 font-bold text-white shadow-md transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLast ? 'Terminer ✨' : 'Suivant →'}
          </button>
        </div>
      </div>

      <HintPanel
        section={section}
        isOpen={hintOpen}
        onClose={() => setHintOpen(false)}
      />

      {showRegenModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border-2 border-[#FFD6E8] bg-white p-6 text-center shadow-2xl">
            <p className="mb-2 text-3xl">🔄</p>
            <p className="mb-6 font-semibold text-[#4a3f55]">
              Tu veux une nouvelle série de {questions.length} questions ?
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowRegenModal(false)}
                className="flex-1 rounded-2xl border-2 border-[#FFD6E8] px-4 py-2 font-semibold text-[#6b4c6e]"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleRegenerate}
                className="flex-1 rounded-2xl bg-gradient-to-r from-[#FF8FAB] to-[#e85d9a] px-4 py-2 font-bold text-white"
              >
                Oui !
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
