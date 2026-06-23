import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface NewScriptModalProps {
  open: boolean
  onClose: () => void
  onCreate: (name: string) => void
}

export function NewScriptModal({ open, onClose, onCreate }: NewScriptModalProps) {
  const [name, setName] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setName('')
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    if (open) document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (name.trim()) {
      onCreate(name.trim())
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_40%_20%,rgba(14,165,233,0.24),rgba(15,23,42,0.36))] backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="surface-panel relative w-full max-w-md overflow-hidden rounded-3xl"
          >
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-sky-100/90 via-white/60 to-transparent" />
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-sky-200/50 to-transparent" />

            <button
              type="button"
              onClick={onClose}
              className="btn-press absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-luxury-muted transition-colors hover:bg-white hover:text-sky-600"
            >
              <X className="h-4 w-4" />
            </button>

            <form onSubmit={handleSubmit} className="relative p-8">
              <div className="mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: 'spring', stiffness: 300 }}
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-200/70 to-white shadow-md ring-1 ring-white/70"
                >
                  <span className="text-2xl">✦</span>
                </motion.div>
                <h2 className="font-display text-3xl font-semibold text-luxury-ink">
                  New Video Script
                </h2>
                <p className="mt-1 text-sm text-luxury-muted">
                  Give your script a name to get started
                </p>
              </div>

              <div className="mb-6">
                <label
                  htmlFor="script-name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-luxury-muted"
                >
                  Script Name
                </label>
                <input
                  ref={inputRef}
                  id="script-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Morning Routine Vlog"
                  className="soft-focus-ring w-full rounded-xl border border-luxury-border bg-white/80 px-4 py-3 text-sm text-luxury-ink placeholder:text-luxury-muted/65 transition-all duration-250 focus:border-sky-300 focus:bg-white"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-press soft-focus-ring flex-1 rounded-xl border border-luxury-border bg-white/90 px-4 py-3 text-sm font-medium text-luxury-muted transition-all hover:border-sky-200 hover:bg-sky-50/60 hover:text-sky-700"
                >
                  Cancel
                </button>
                <motion.button
                  type="submit"
                  disabled={!name.trim()}
                  whileHover={name.trim() ? { scale: 1.01 } : {}}
                  whileTap={name.trim() ? { scale: 0.98 } : {}}
                  className="btn-press soft-focus-ring flex-1 rounded-xl bg-gradient-to-r from-sky-500 via-sky-400 to-cyan-400 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-200/70 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-300/70 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                >
                  Create Script
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
