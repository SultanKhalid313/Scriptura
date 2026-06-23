import { AnimatePresence, motion } from 'framer-motion'
import { Film, Plus, Search, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BackupPanel } from '../components/BackupPanel'
import { NewScriptModal } from '../components/NewScriptModal'
import { ScriptCard } from '../components/ScriptCard'
import { useScriptsContext } from '../context/ScriptsContext'
import { SCRIPT_STATUSES, STATUS_CONFIG, type ScriptStatus } from '../types'

export function HomePage() {
  const { scripts, createScript, deleteScript, updateStatus, exportAllScripts, importScriptsFromFile } =
    useScriptsContext()
  const [modalOpen, setModalOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | ScriptStatus>('all')
  const navigate = useNavigate()

  function handleCreate(name: string) {
    const script = createScript(name)
    navigate(`/script/${script.id}`)
  }

  const filteredScripts = useMemo(() => {
    return scripts.filter((script) => {
      const byQuery =
        query.trim() === '' ||
        script.name.toLowerCase().includes(query.toLowerCase()) ||
        script.lines.some((line) => line.text.toLowerCase().includes(query.toLowerCase()))
      const byStatus = statusFilter === 'all' || script.status === statusFilter
      return byQuery && byStatus
    })
  }, [scripts, query, statusFilter])

  const inProgressCount = scripts.filter((s) => s.status === 'in-progress').length

  return (
    <div className="gradient-bg min-h-screen">
      <header className="glass-panel border-b border-luxury-border/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-sky-500 shadow-md">
              <Film className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold text-luxury-ink">Scriptura</h1>
              <p className="text-xs text-luxury-muted">Video Script Manager</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="btn-press flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-400 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-200/60 hover:shadow-lg"
          >
            <Plus className="h-4 w-4" />
            New Script
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Hero */}
        <section className="surface-panel mb-8 overflow-hidden rounded-2xl">
          <div className="relative bg-gradient-to-r from-sky-500/10 via-sky-100/40 to-cyan-100/30 px-6 py-8 md:px-8 md:py-10">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sky-300/20 blur-2xl" />
            <div className="relative">
              <h2 className="font-display text-3xl font-semibold text-luxury-ink md:text-4xl">
                Your Scripts
              </h2>
              <p className="mt-2 max-w-lg text-luxury-muted">
                Write, organize, and preview video scripts in one beautiful workspace.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-sky-700 shadow-sm">
                  {scripts.length} {scripts.length === 1 ? 'script' : 'scripts'}
                </span>
                <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-luxury-muted shadow-sm">
                  {inProgressCount} in progress
                </span>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="border-t border-luxury-border/50 px-4 py-4 md:px-6">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search scripts..."
                className="w-full rounded-xl border border-luxury-border bg-white py-2.5 pl-10 pr-4 text-sm text-luxury-ink placeholder:text-luxury-muted/60 focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-100"
              />
            </div>
          </div>

          {/* Status filter */}
          <div className="flex flex-wrap gap-2 border-t border-luxury-border/50 px-4 py-3 md:px-6">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                statusFilter === 'all'
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-white text-luxury-muted hover:bg-sky-50 hover:text-sky-600'
              }`}
            >
              All
            </button>
            {SCRIPT_STATUSES.map((status) => {
              const cfg = STATUS_CONFIG[status]
              const active = statusFilter === status
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? `${cfg.bg} ${cfg.color} ring-1 ${cfg.border}`
                      : 'bg-white text-luxury-muted hover:bg-sky-50'
                  }`}
                >
                  {cfg.label}
                </button>
              )
            })}
          </div>

          <BackupPanel
            scriptCount={scripts.length}
            onExport={exportAllScripts}
            onImport={importScriptsFromFile}
          />
        </section>

        {filteredScripts.length === 0 ? (
          <div className="elevated-card flex flex-col items-center rounded-2xl px-8 py-16 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100">
              <Sparkles className="h-8 w-8 text-sky-500" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-luxury-ink">
              {scripts.length === 0 ? 'No scripts yet' : 'No matches found'}
            </h3>
            <p className="mt-2 max-w-sm text-sm text-luxury-muted">
              {scripts.length === 0
                ? 'Create your first script and start writing.'
                : 'Try a different search or filter.'}
            </p>
            <button
              type="button"
              onClick={() => (scripts.length === 0 ? setModalOpen(true) : setStatusFilter('all'))}
              className="btn-press mt-6 flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-sky-600"
            >
              <Plus className="h-4 w-4" />
              {scripts.length === 0 ? 'Create Script' : 'Show All'}
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {filteredScripts.map((script, i) => (
                <ScriptCard
                  key={script.id}
                  script={script}
                  index={i}
                  onClick={() => navigate(`/script/${script.id}`)}
                  onDelete={() => deleteScript(script.id)}
                  onStatusChange={(status) => updateStatus(script.id, status)}
                />
              ))}
            </AnimatePresence>

            <motion.button
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              onClick={() => setModalOpen(true)}
              className="btn-press flex min-h-[200px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-sky-200 bg-sky-50/40 transition hover:border-sky-300 hover:bg-sky-50/70"
            >
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm">
                <Plus className="h-5 w-5 text-sky-500" />
              </div>
              <span className="text-sm font-semibold text-sky-600">New Script</span>
            </motion.button>
          </div>
        )}
      </main>

      <NewScriptModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={handleCreate}
      />
    </div>
  )
}
