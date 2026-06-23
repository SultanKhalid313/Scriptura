import { ChevronDown, Lightbulb, MoveDiagonal2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface VideoTipsPanelProps {
  tips: string
  onChange: (tips: string) => void
}

const DEFAULT_WIDTH = 320
const DEFAULT_HEIGHT = 200

export function VideoTipsPanel({ tips, onChange }: VideoTipsPanelProps) {
  const [expanded, setExpanded] = useState(true)
  const [size, setSize] = useState({ width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT })
  const editorRef = useRef<HTMLDivElement>(null)
  const resizing = useRef(false)
  const start = useRef({ x: 0, y: 0, width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT })

  useEffect(() => {
    if (!editorRef.current) return
    if (document.activeElement === editorRef.current) return
    const nextHtml = toEditableHtml(tips)
    if (editorRef.current.innerHTML !== nextHtml) {
      editorRef.current.innerHTML = nextHtml
    }
  }, [tips])

  useEffect(() => {
    function onMove(e: MouseEvent) {
      if (!resizing.current) return
      const dx = start.current.x - e.clientX
      const dy = start.current.y - e.clientY
      setSize({
        width: Math.min(560, Math.max(260, start.current.width + dx)),
        height: Math.min(420, Math.max(150, start.current.height + dy)),
      })
    }

    function onUp() {
      resizing.current = false
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
  }, [])

  function beginResize(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    resizing.current = true
    start.current = { x: e.clientX, y: e.clientY, width: size.width, height: size.height }
  }

  return (
    <div
      className="pointer-events-none absolute bottom-4 right-4 z-10"
      style={{ width: size.width }}
    >
      <div
        className="surface-panel pointer-events-auto relative flex flex-col overflow-hidden rounded-xl"
        style={{ height: expanded ? size.height : undefined }}
        onClick={(e) => e.stopPropagation()}
      >
        {expanded && (
          <button
            type="button"
            onMouseDown={beginResize}
            className="absolute left-1.5 top-1.5 z-20 flex h-6 w-6 cursor-nw-resize items-center justify-center rounded-md bg-white/90 text-sky-500 shadow-sm hover:bg-sky-50"
            title="Drag to resize"
            aria-label="Resize tips panel"
          >
            <MoveDiagonal2 className="h-3.5 w-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="btn-press flex shrink-0 items-center justify-between gap-2 border-b border-sky-100 bg-sky-50/80 px-3 py-2.5 pl-9 text-left"
        >
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-sky-500" />
            <span className="text-sm font-semibold text-luxury-ink">Video Tips</span>
          </div>
          <ChevronDown
            className={`h-4 w-4 text-sky-500 transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </button>

        {expanded && (
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => onChange((e.currentTarget as HTMLDivElement).innerHTML)}
            className="min-h-0 flex-1 overflow-y-auto bg-white/70 px-3 py-2.5 text-sm leading-relaxed text-luxury-ink focus:outline-none [&_b]:font-semibold [&_li]:ml-4 [&_li]:list-disc [&_ol]:ml-3 [&_ol]:list-decimal [&_p]:my-1 [&_strong]:font-semibold [&_ul]:my-1 [&_ul]:ml-3 [&_ul]:list-disc"
          />
        )}
      </div>
    </div>
  )
}

function toEditableHtml(value: string) {
  if (!value) return '<p>Paste your tips here...</p>'
  const hasHtml = /<[^>]+>/.test(value)
  if (hasHtml) return value
  return escapeHtml(value).replace(/\n/g, '<br />')
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
