import { Plus, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useRef } from 'react'
import { BadgePicker } from './BadgePicker'
import type { ScriptLine } from '../types'

interface ScriptLineEditorProps {
  line: ScriptLine
  index: number
  isActive: boolean
  isLastEmpty: boolean
  onTextChange: (text: string) => void
  onBadgeChange: (badge: ScriptLine['badge']) => void
  onEnter: () => void
  onBackspace: () => void
  onAddLine: () => void
  onDeleteLine: () => void
  onFocus: () => void
  autoFocus?: boolean
}

export function ScriptLineEditor({
  line,
  index,
  isActive,
  isLastEmpty,
  onTextChange,
  onBadgeChange,
  onEnter,
  onBackspace,
  onAddLine,
  onDeleteLine,
  onFocus,
  autoFocus,
}: ScriptLineEditorProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const isEmpty = line.text.trim() === ''

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus()
      rowRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }, [autoFocus])

  useEffect(() => {
    const el = inputRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }, [line.text])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        onEnter()
      }
      if (e.key === 'Backspace' && line.text === '') {
        e.preventDefault()
        onBackspace()
      }
    },
    [line.text, onEnter, onBackspace]
  )

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const el = e.target
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
    onTextChange(el.value)
  }

  const placeholder =
    index === 0 && isEmpty
      ? 'Start your first line…'
      : isActive && isEmpty
        ? 'Type here, press Enter for next line'
        : ''

  return (
    <div
      ref={rowRef}
      className={`group rounded-lg border px-2 py-1.5 transition-colors ${
        isActive
          ? 'border-sky-300 bg-sky-50/70'
          : isEmpty && !isLastEmpty
            ? 'border-transparent bg-transparent opacity-70'
            : 'border-transparent hover:border-luxury-border/60 hover:bg-white/70'
      }`}
    >
      <div className="flex items-start gap-2">
        <span className="mt-2 w-6 shrink-0 text-right text-xs font-medium text-sky-600/80 tabular-nums">
          {index + 1}
        </span>

        <div className="min-w-0 flex-1">
          <textarea
            ref={inputRef}
            value={line.text}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            onFocus={onFocus}
            rows={1}
            placeholder={placeholder}
            className={`w-full resize-none bg-transparent py-1.5 text-[15px] leading-6 focus:outline-none ${
              isEmpty
                ? 'text-luxury-muted placeholder:text-sky-500/70'
                : 'text-luxury-ink placeholder:text-luxury-muted/50'
            }`}
            style={{ minHeight: '24px' }}
          />
        </div>

        <div
          className={`mt-0.5 flex shrink-0 items-center gap-1 ${
            isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          <BadgePicker value={line.badge} onChange={onBadgeChange} />
          <button
            type="button"
            onClick={onAddLine}
            className="btn-press flex h-7 w-7 items-center justify-center rounded-md border border-luxury-border bg-white text-sky-600 hover:border-sky-200 hover:bg-sky-50"
            aria-label="Add line"
            title="Add line"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onDeleteLine}
            className="btn-press flex h-7 w-7 items-center justify-center rounded-md border border-luxury-border bg-white text-luxury-muted hover:border-red-200 hover:bg-red-50 hover:text-red-500"
            aria-label="Delete line"
            title="Delete line"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
