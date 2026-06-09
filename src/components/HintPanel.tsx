import type { Section } from '../types'

interface HintPanelProps {
  section: Section | undefined
  isOpen: boolean
  onClose: () => void
}

export function HintPanel({ section, isOpen, onClose }: HintPanelProps) {
  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <aside
        className="animate-slide-in fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        role="dialog"
        aria-label="Indice du cours"
      >
        <div className="flex items-center justify-between border-b border-[#FFD6E8] bg-gradient-to-r from-[#FFD6E8] to-[#E8D9FF] px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8b7a9e]">
              📖 Indice — Cours
            </p>
            <h2
              className="text-lg font-bold text-[#e85d9a]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {section?.title ?? 'Section introuvable'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white/70 px-3 py-1 text-sm font-bold text-[#6b4c6e] transition hover:bg-white"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {section ? (
            <div
              className="course-content"
              dangerouslySetInnerHTML={{ __html: section.contentHtml }}
            />
          ) : (
            <p className="text-[#8b7a9e]">Aucun contenu de cours disponible pour cette question.</p>
          )}
        </div>
      </aside>
    </>
  )
}
