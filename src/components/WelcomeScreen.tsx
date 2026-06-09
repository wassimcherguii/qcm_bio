import { useState } from 'react'

interface WelcomeScreenProps {
  courseTitle: string
  onStart: (name: string) => void
}

export function WelcomeScreen({ courseTitle, onStart }: WelcomeScreenProps) {
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) onStart(name.trim())
  }

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-3xl border-2 border-[#FFD6E8] bg-white/80 p-8 shadow-xl backdrop-blur-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#FFD6E8] to-[#C8F7DC] text-5xl shadow-lg">
            🦠
          </div>
          <h1
            className="mb-2 text-2xl font-bold text-[#e85d9a]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            QCM Bio
          </h1>
          <p className="text-sm text-[#8b7a9e]">{courseTitle}</p>
        </div>

        <p className="mb-6 text-center text-[#6b4c6e]">
          Salut ! Entre ton prénom pour commencer ta session de révision 🌸
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ton prénom..."
            className="w-full rounded-2xl border-2 border-[#FFD6E8] bg-[#FFF9FC] px-4 py-3 text-center text-lg outline-none transition focus:border-[#FF8FAB] focus:ring-2 focus:ring-[#FFD6E8]"
            autoFocus
            maxLength={30}
          />
          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full rounded-2xl bg-gradient-to-r from-[#FF8FAB] to-[#e85d9a] px-6 py-3 text-lg font-bold text-white shadow-lg transition hover:scale-[1.02] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
          >
            Commencer ✨
          </button>
        </form>
      </div>
    </div>
  )
}
