import { ArrowLeft, Clapperboard, Plus } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useScriptsContext } from '../context/ScriptsContext'
import { PreviewPanel } from '../components/PreviewPanel'
import { LargePreviewButton, LargePreviewOverlay } from '../components/LargePreviewOverlay'
import { SaveIndicator } from '../components/SaveIndicator'
import { ScriptLineEditor } from '../components/ScriptLineEditor'
import { StatusPicker } from '../components/StatusPicker'
import { VideoTipsPanel } from '../components/VideoTipsPanel'

export function ScriptingPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getScript, updateLine, addLineAfter, removeLine, updateStatus, updateScript } =
    useScriptsContext()
  const script = id ? getScript(id) : undefined

  const [activeLineId, setActiveLineId] = useState<string | null>(null)
  const [focusLineId, setFocusLineId] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [largePreviewOpen, setLargePreviewOpen] = useState(false)

  useEffect(() => {
    if (!script && id) {
      navigate('/')
    }
  }, [script, id, navigate])

  useEffect(() => {
    if (script && !activeLineId && script.lines.length > 0) {
      setActiveLineId(script.lines[0].id)
    }
  }, [script, activeLineId])

  const flashSaved = useCallback(() => {
    setSaved(true)
    const t = setTimeout(() => setSaved(false), 1800)
    return () => clearTimeout(t)
  }, [])

  const handleEnter = useCallback(
    (lineId: string) => {
      if (!id) return
      flashSaved()
      const newId = addLineAfter(id, lineId)
      setFocusLineId(newId)
      setActiveLineId(newId)
    },
    [id, addLineAfter, flashSaved]
  )

  const handleBackspace = useCallback(
    (lineId: string, lineIndex: number) => {
      if (!id || !script) return
      if (lineIndex === 0 && script.lines.length === 1) return
      const prevLine = script.lines[lineIndex - 1]
      removeLine(id, lineId)
      if (prevLine) {
        setFocusLineId(prevLine.id)
        setActiveLineId(prevLine.id)
      }
    },
    [id, script, removeLine]
  )

  const handleDeleteLine = useCallback(
    (lineId: string, lineIndex: number) => {
      if (!id || !script) return
      if (lineIndex === 0 && script.lines.length === 1) return
      const prevLine = script.lines[lineIndex - 1]
      const nextLine = script.lines[lineIndex + 1]
      removeLine(id, lineId)
      const target = nextLine ?? prevLine
      if (target) {
        setFocusLineId(target.id)
        setActiveLineId(target.id)
      }
    },
    [id, script, removeLine]
  )

  if (!script) return null

  const lastEmptyLineId =
    [...script.lines].reverse().find((line) => !line.text.trim())?.id ?? null

  return (
    <div className="gradient-bg flex h-screen flex-col overflow-hidden">
      <header className="glass-panel z-10 flex shrink-0 items-center justify-between border-b border-luxury-border/60 px-4 py-3.5 md:px-6">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="btn-press soft-focus-ring flex items-center gap-2 rounded-xl border border-luxury-border bg-white/90 px-3 py-2 text-sm font-medium text-luxury-muted transition-all hover:border-sky-200 hover:bg-sky-50/70 hover:text-sky-600"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-100 via-white to-sky-50 shadow-sm ring-1 ring-white/70">
              <Clapperboard className="h-4 w-4 text-sky-500" />
            </div>
            <p className="text-[11px] text-luxury-muted">
              {script.lines.filter((l) => l.text.trim()).length} lines written
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <StatusPicker
            value={script.status}
            onChange={(status) => {
              if (id) {
                updateStatus(id, status)
                flashSaved()
              }
            }}
            size="md"
            align="right"
          />
          <SaveIndicator visible={saved} />
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-2 p-2 lg:flex-row">
        {/* Editor */}
        <div className="surface-panel flex min-h-0 w-full shrink-0 flex-col rounded-2xl lg:w-[42%] lg:max-w-2xl">
          <div className="flex shrink-0 items-center justify-between border-b border-luxury-border/30 px-4 py-2.5 md:px-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-luxury-muted">
              Script Editor
            </span>
            <button
              type="button"
              onClick={() => {
                if (!id || script.lines.length === 0) return
                const lastLine = script.lines[script.lines.length - 1]
                handleEnter(lastLine.id)
              }}
              className="btn-press flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-100"
            >
              <Plus className="h-3.5 w-3.5" />
              Add line
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-3 md:px-4">
            <div className="space-y-1">
              {script.lines.map((line, index) => (
                <ScriptLineEditor
                  key={line.id}
                  line={line}
                  index={index}
                  isActive={activeLineId === line.id}
                  isLastEmpty={line.id === lastEmptyLineId}
                  autoFocus={focusLineId === line.id}
                  onTextChange={(text) => {
                    if (id) updateLine(id, line.id, { text })
                  }}
                  onBadgeChange={(badge) => {
                    if (id) {
                      updateLine(id, line.id, { badge })
                      flashSaved()
                    }
                  }}
                  onEnter={() => handleEnter(line.id)}
                  onBackspace={() => handleBackspace(line.id, index)}
                  onAddLine={() => handleEnter(line.id)}
                  onDeleteLine={() => handleDeleteLine(line.id, index)}
                  onFocus={() => {
                    setActiveLineId(line.id)
                    setFocusLineId(null)
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Preview + bottom-right tips */}
        <div className="surface-panel relative min-h-0 flex-1 overflow-hidden rounded-2xl">
          <div className="absolute right-4 top-4 z-10">
            <LargePreviewButton onClick={() => setLargePreviewOpen(true)} />
          </div>
          <PreviewPanel title={script.name} lines={script.lines} />
          <VideoTipsPanel
            tips={script.tips}
            onChange={(tips) => {
              if (id) updateScript(id, { tips })
            }}
          />
        </div>
      </div>

      <LargePreviewOverlay
        open={largePreviewOpen}
        onClose={() => setLargePreviewOpen(false)}
        title={script.name}
        lines={script.lines}
        tips={script.tips}
        onTipsChange={(tips) => {
          if (id) updateScript(id, { tips })
        }}
      />
    </div>
  )
}
