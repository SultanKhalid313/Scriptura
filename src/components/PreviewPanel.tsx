import { BADGE_CONFIG, type ScriptLine } from '../types'

interface PreviewPanelProps {
  title: string
  lines: ScriptLine[]
  variant?: 'default' | 'large'
}

export function PreviewPanel({ title, lines, variant = 'default' }: PreviewPanelProps) {
  const filledLines = lines.filter((l) => l.text.trim())
  const isLarge = variant === 'large'

  if (isLarge) {
    return (
      <div className="flex h-full flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-8 pb-48 md:px-10 md:py-10">
          <div className="max-w-4xl text-left">
            <h2 className="mb-6 border-b border-luxury-border/60 pb-4 font-sans text-2xl font-semibold text-luxury-ink md:text-3xl">
              {title}
            </h2>

            {filledLines.length === 0 ? (
              <p className="font-sans text-base text-luxury-muted">
                Your script will appear here as you write.
              </p>
            ) : (
              <div className="space-y-3">
                {filledLines.map((line) => {
                  const badge = line.badge ? BADGE_CONFIG[line.badge] : null
                  return (
                    <div key={line.id} className="text-left">
                      {badge && (
                        <div className="mb-1 flex items-center gap-1.5">
                          <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                          <span className={`text-[10px] font-semibold uppercase tracking-wide ${badge.color}`}>
                            {badge.label}
                          </span>
                        </div>
                      )}
                      <p className="font-sans text-base leading-relaxed text-luxury-ink md:text-lg md:leading-7">
                        {line.text}
                      </p>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-8 pb-48 md:px-10 md:py-10">
        <div className="mx-auto max-w-3xl text-left">
          <header className="mb-8 border-b border-luxury-border/50 pb-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-500">
              Script Preview
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-luxury-ink md:text-4xl">
              {title}
            </h2>
          </header>

          {filledLines.length === 0 ? (
            <p className="font-sans text-base text-luxury-muted">
              Your script will appear here as you write.
            </p>
          ) : (
            <div className="space-y-5">
              {filledLines.map((line) => {
                const badge = line.badge ? BADGE_CONFIG[line.badge] : null
                return (
                  <div key={line.id}>
                    {badge && (
                      <div className="mb-2 flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${badge.dot}`} />
                        <span className={`text-xs font-semibold uppercase tracking-widest ${badge.color}`}>
                          {badge.label}
                        </span>
                      </div>
                    )}
                    <p className="font-sans text-lg leading-relaxed text-luxury-ink md:text-xl">
                      {line.text}
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
