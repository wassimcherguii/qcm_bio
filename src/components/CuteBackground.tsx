export function CuteBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      <div className="animate-float absolute -left-8 top-16 text-5xl opacity-30">🌸</div>
      <div className="animate-float absolute right-8 top-24 text-4xl opacity-25" style={{ animationDelay: '1s' }}>🧬</div>
      <div className="animate-float absolute bottom-32 left-12 text-4xl opacity-20" style={{ animationDelay: '2s' }}>🌿</div>
      <div className="animate-float absolute bottom-20 right-16 text-5xl opacity-25" style={{ animationDelay: '0.5s' }}>🔬</div>
      <div className="animate-sparkle absolute left-1/4 top-1/3 text-2xl opacity-30">✨</div>
      <div className="animate-sparkle absolute right-1/3 top-1/2 text-xl opacity-20" style={{ animationDelay: '1s' }}>⭐</div>

      <svg className="absolute -right-20 -top-20 h-64 w-64 opacity-20" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="80" fill="#FFD6E8" />
        <circle cx="130" cy="80" r="15" fill="#FF8FAB" />
        <circle cx="70" cy="90" r="10" fill="#FF8FAB" />
        <circle cx="100" cy="120" r="8" fill="#FF8FAB" />
      </svg>

      <svg className="absolute -bottom-16 -left-16 h-48 w-48 opacity-15" viewBox="0 0 200 200">
        <ellipse cx="100" cy="100" rx="90" ry="70" fill="#C8F7DC" />
        <ellipse cx="100" cy="100" rx="40" ry="30" fill="#E8D9FF" />
      </svg>
    </div>
  )
}
