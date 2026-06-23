import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function SaveIndicator({ visible }: { visible: boolean }) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 4 }}
      transition={{ duration: 0.25 }}
      className="flex items-center gap-1.5 rounded-full border border-sky-200/70 bg-white/80 px-2.5 py-1 text-xs font-semibold text-sky-600 shadow-sm"
    >
      <motion.span
        animate={visible ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 0.4 }}
        className="flex h-4 w-4 items-center justify-center rounded-full bg-sky-100 shadow-sm"
      >
        <Sparkles className="h-2.5 w-2.5 text-sky-500" />
      </motion.span>
      Saved
    </motion.div>
  )
}
