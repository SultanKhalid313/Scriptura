import { AnimatePresence, motion } from 'framer-motion'
import { Maximize2, X } from 'lucide-react'
import { useEffect } from 'react'
import { PreviewPanel } from './PreviewPanel'
import { VideoTipsPanel } from './VideoTipsPanel'
import type { ScriptLine } from '../types'

interface LargePreviewOverlayProps {
  open: boolean
  onClose: () => void
  title: string
  lines: ScriptLine[]
  tips: string
  onTipsChange: (tips: string) => void
}

export function LargePreviewOverlay({
  open,
  onClose,
  title,
  lines,
  tips,
  onTipsChange,
}: LargePreviewOverlayProps) {
  useEffect(() => {
    if (!open) return
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[radial-gradient(circle_at_80%_10%,rgba(56,189,248,0.28),transparent_38%),radial-gradient(circle_at_0%_100%,rgba(14,165,233,0.2),transparent_34%),linear-gradient(160deg,#f8fcff,#eff7ff)]"
        >
          <motion.button
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.15 }}
            type="button"
            onClick={onClose}
            className="btn-press absolute left-1/2 top-5 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-luxury-border/80 bg-white/95 px-5 py-2.5 text-sm font-medium text-luxury-muted shadow-lg shadow-sky-100/50 backdrop-blur-md transition-all hover:border-sky-200 hover:bg-white hover:text-sky-600"
          >
            <X className="h-4 w-4" />
            Exit Preview
          </motion.button>

          <div className="relative h-full">
            <PreviewPanel title={title} lines={lines} variant="large" />
            <VideoTipsPanel tips={tips} onChange={onTipsChange} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

interface LargePreviewButtonProps {
  onClick: () => void
}

export function LargePreviewButton({ onClick }: LargePreviewButtonProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="btn-press soft-focus-ring flex items-center gap-2 rounded-xl border border-sky-200 bg-white/90 px-3.5 py-2 text-sm font-medium text-sky-700 shadow-md shadow-sky-100/60 transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50 hover:shadow-lg hover:shadow-sky-200/60"
    >
      <Maximize2 className="h-4 w-4" />
      Large Preview
    </motion.button>
  )
}
