import type { Question } from '../types'

interface QuestionCardProps {
  question: Question
  selectedOptionId: string | undefined
  onSelect: (optionId: string) => void
  showFeedback: boolean
}

const OPTION_LABELS = ['A', 'B', 'C', 'D']

export function QuestionCard({
  question,
  selectedOptionId,
  onSelect,
  showFeedback,
}: QuestionCardProps) {
  return (
    <div className="rounded-3xl border-2 border-[#FFD6E8] bg-white/90 p-6 shadow-lg backdrop-blur-sm">
      <p className="mb-6 text-lg font-semibold leading-relaxed text-[#4a3f55]">
        {question.text}
      </p>

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedOptionId === option.id
          const isCorrect = option.id === question.correctOptionId
          const showResult = showFeedback && isSelected

          let borderClass = 'border-[#FFD6E8] hover:border-[#FF8FAB] hover:bg-[#FFF5F9]'
          if (showFeedback && isSelected) {
            borderClass = isCorrect
              ? 'border-[#6ecf8f] bg-[#e8faf0] animate-bounce-correct'
              : 'border-[#ff8a8a] bg-[#fff0f0]'
          } else if (isSelected) {
            borderClass = 'border-[#C8F7DC] bg-[#f0fff6] ring-2 ring-[#C8F7DC]'
          }

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelect(option.id)}
              className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${borderClass}`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FFD6E8] to-[#E8D9FF] text-sm font-bold text-[#6b4c6e]">
                {OPTION_LABELS[index]}
              </span>
              <span className="text-[#4a3f55]">{option.text}</span>
              {showResult && (
                <span className="ml-auto text-lg">
                  {isCorrect ? '✅' : '❌'}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
