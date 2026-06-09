interface SessionCompleteProps {
  studentName: string
  score: number
  total: number
  message: string
  onRegenerate: () => void
  onChangeName: () => void
}

export function SessionComplete({
  studentName,
  score,
  total,
  message,
  onRegenerate,
  onChangeName,
}: SessionCompleteProps) {
  const percent = total > 0 ? Math.round((score / total) * 100) : 0

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-3xl border-2 border-[#FFD6E8] bg-white/90 p-8 text-center shadow-xl backdrop-blur-sm">
        <div className="mb-4 text-5xl">🎉</div>
        <h2
          className="mb-2 text-2xl font-bold text-[#e85d9a]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Bravo {studentName} !
        </h2>
        <p className="mb-6 text-[#6b4c6e]">{message}</p>

        <div className="mb-6 rounded-2xl bg-gradient-to-br from-[#FFD6E8] to-[#C8F7DC] p-6">
          <p className="text-4xl font-extrabold text-[#e85d9a]">
            {score}/{total}
          </p>
          <p className="mt-1 text-sm font-semibold text-[#6b4c6e]">{percent}% de bonnes réponses</p>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={onRegenerate}
            className="w-full rounded-2xl bg-gradient-to-r from-[#FF8FAB] to-[#e85d9a] px-6 py-3 font-bold text-white shadow-lg transition hover:scale-[1.02]"
          >
            Nouvelle session 🔄
          </button>
          <button
            type="button"
            onClick={onChangeName}
            className="w-full rounded-2xl border-2 border-[#FFD6E8] bg-white px-6 py-3 font-semibold text-[#6b4c6e] transition hover:bg-[#FFF5F9]"
          >
            Changer de prénom
          </button>
        </div>
      </div>
    </div>
  )
}
