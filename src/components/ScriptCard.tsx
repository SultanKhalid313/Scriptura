import { motion } from 'framer-motion'
import { Clock, FileText, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { StatusPicker } from './StatusPicker'
import { STATUS_CONFIG, type Script, type ScriptStatus } from '../types'

interface ScriptCardProps {
  script: Script
  index: number
  onClick: () => void
  onDelete: () => void
  onStatusChange: (status: ScriptStatus) => void
}

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function getPreview(lines: Script['lines']) {
  const text = lines.map((l) => l.text).filter(Boolean).join(' ')
  return text.length > 100 ? text.slice(0, 100) + '…' : text || 'Start writing…'
}

export function ScriptCard({ script, index, onClick, onDelete, onStatusChange }: ScriptCardProps) {
  const [hovered, setHovered] = useState(false)
  const lineCount = script.lines.filter((l) => l.text.trim()).length
  const statusConfig = STATUS_CONFIG[script.status]

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      whileHover={{ y: -3 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group cursor-pointer"
    >
      <div
        onClick={onClick}
        className="elevated-card relative overflow-visible rounded-2xl p-5 transition-all hover:shadow-lg"
      >
        <div className={`absolute left-0 top-4 bottom-4 w-1 rounded-r-full ${statusConfig.dot}`} />

        <div className="pl-3">
          <div className="mb-3 flex items-start justify-between gap-2">
            <StatusPicker value={script.status} onChange={onStatusChange} align="left" />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onDelete()
              }}
              className={`btn-press flex h-7 w-7 items-center justify-center rounded-lg text-luxury-muted transition hover:bg-red-50 hover:text-red-500 ${
                hovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>

          <h3 className="mb-2 font-display text-lg font-semibold text-luxury-ink group-hover:text-sky-700">
            {script.name}
          </h3>

          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-luxury-muted">
            {getPreview(script.lines)}
          </p>

          <div className="flex items-center gap-3 text-xs text-luxury-muted">
            <span className="flex items-center gap-1">
              <FileText className="h-3 w-3" />
              {lineCount} lines
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatDate(script.updatedAt)}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
