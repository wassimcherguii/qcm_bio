interface ProgressBarProps {
  current: number
  total: number
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percent = total > 0 ? (current / total) * 100 : 0

  return (
    <div className="w-full">
      <div className="mb-1 flex justify-between text-sm font-semibold text-[#6b4c6e]">
        <span>Question {current}/{total}</span>
        <span>{Math.round(percent)}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/60 shadow-inner">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#FF8FAB] via-[#FFD6E8] to-[#C8F7DC] transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
