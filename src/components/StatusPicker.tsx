import {
  CheckCircle2,
  ChevronDown,
  CircleDot,
  Clapperboard,
  Lightbulb,
  Pencil,
  Video,
} from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { SCRIPT_STATUSES, STATUS_CONFIG, type ScriptStatus } from '../types'

const STATUS_ICONS: Record<ScriptStatus, typeof Lightbulb> = {
  idea: Lightbulb,
  draft: Pencil,
  'in-progress': CircleDot,
  'ready-to-record': Video,
  recorded: Clapperboard,
  posted: CheckCircle2,
}

interface StatusPickerProps {
  value: ScriptStatus
  onChange: (status: ScriptStatus) => void
  size?: 'sm' | 'md'
  align?: 'left' | 'right'
}

export function StatusPicker({ value, onChange, size = 'sm', align = 'left' }: StatusPickerProps) {
  const [open, setOpen] = useState(false)
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({})
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const config = STATUS_CONFIG[value]
  const Icon = STATUS_ICONS[value]
  const isMd = size === 'md'

  useLayoutEffect(() => {
    if (!open || !buttonRef.current) return

    const rect = buttonRef.current.getBoundingClientRect()
    const menuWidth = 220
    const menuHeight = 280
    const gap = 8

    let top = rect.bottom + gap
    let left = align === 'right' ? rect.right - menuWidth : rect.left

    if (top + menuHeight > window.innerHeight - 8) {
      top = rect.top - menuHeight - gap
    }
    if (left + menuWidth > window.innerWidth - 8) {
      left = window.innerWidth - menuWidth - 8
    }
    if (left < 8) left = 8

    setMenuStyle({ top, left, width: menuWidth })
  }, [open, align])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target as Node
      if (buttonRef.current?.contains(target) || menuRef.current?.contains(target)) return
      setOpen(false)
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) {
      document.addEventListener('mousedown', handleClick)
      document.addEventListener('keydown', handleKey)
    }
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  const menu = open
    ? createPortal(
        <div
          ref={menuRef}
          style={menuStyle}
          className="surface-panel fixed z-[100] overflow-hidden rounded-xl shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="border-b border-luxury-border/60 px-3 py-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-luxury-muted">
              Script Status
            </p>
          </div>
          <div className="p-1">
            {SCRIPT_STATUSES.map((key) => {
              const cfg = STATUS_CONFIG[key]
              const StatusIcon = STATUS_ICONS[key]
              const isActive = value === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    onChange(key)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors hover:bg-sky-50/80 ${
                    isActive ? `${cfg.bg} ring-1 ${cfg.ring}` : ''
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-md ${cfg.bg} ${cfg.color}`}
                  >
                    <StatusIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className={cfg.color}>{cfg.label}</span>
                  {isActive && <span className={`ml-auto h-1.5 w-1.5 rounded-full ${cfg.dot}`} />}
                </button>
              )
            })}
          </div>
        </div>,
        document.body
      )
    : null

  return (
    <div className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(!open)}
        className={`btn-press flex items-center gap-1.5 rounded-full border font-semibold transition-all ${config.bg} ${config.color} ${config.border} ${
          isMd ? 'px-3.5 py-1.5 text-sm' : 'px-2.5 py-1 text-xs'
        }`}
      >
        <Icon className={isMd ? 'h-3.5 w-3.5' : 'h-3 w-3'} />
        {config.label}
        <ChevronDown className={`transition-transform ${open ? 'rotate-180' : ''} ${isMd ? 'h-3.5 w-3.5' : 'h-3 w-3'}`} />
      </button>
      {menu}
    </div>
  )
}

export function StatusBadge({ status }: { status: ScriptStatus }) {
  const config = STATUS_CONFIG[status]
  const Icon = STATUS_ICONS[status]

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${config.bg} ${config.color} ${config.border}`}
    >
      <Icon className="h-2.5 w-2.5" />
      {config.label}
    </span>
  )
}
