import { motion } from 'framer-motion'
import { ChevronDown, Tag } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { BADGE_CONFIG, type BadgeType } from '../types'

interface BadgePickerProps {
  value: BadgeType
  onChange: (badge: BadgeType) => void
}

export function BadgePicker({ value, onChange }: BadgePickerProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const config = value ? BADGE_CONFIG[value] : null

  return (
    <div ref={ref} className="relative">
      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen(!open)}
        className={`btn-press flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-medium transition-all duration-200 ${
          config
            ? `${config.bg} ${config.color} ${config.border} shadow-sm`
            : 'border-luxury-border bg-white/70 text-luxury-muted hover:border-sky-200 hover:bg-sky-50/60 hover:text-sky-600'
        }`}
      >
        {config ? (
          <>
            <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
            {config.label}
          </>
        ) : (
          <>
            <Tag className="h-3 w-3" />
            Label
          </>
        )}
        <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </motion.button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -4, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.98 }}
          transition={{ duration: 0.15 }}
          className="surface-panel absolute left-0 top-full z-50 mt-2 min-w-[172px] overflow-hidden rounded-xl"
        >
          <div className="p-1">
            {(Object.keys(BADGE_CONFIG) as Exclude<BadgeType, null>[]).map((key) => {
              const cfg = BADGE_CONFIG[key]
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    onChange(key)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors hover:bg-sky-50/80 ${
                    value === key ? 'bg-sky-50 ring-1 ring-sky-100' : ''
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${cfg.dot}`} />
                  <span className={cfg.color}>{cfg.label}</span>
                </button>
              )
            })}
            {value && (
              <>
                <div className="my-1 h-px bg-luxury-border" />
                <button
                  type="button"
                  onClick={() => {
                    onChange(null)
                    setOpen(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-luxury-muted transition-colors hover:bg-red-50 hover:text-red-500"
                >
                  Remove label
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </div>
  )
}
