import { Download, Upload } from 'lucide-react'
import { useRef, useState } from 'react'

interface BackupPanelProps {
  scriptCount: number
  onExport: () => void
  onImport: (file: File, mode: 'merge' | 'replace') => Promise<number>
}

export function BackupPanel({ scriptCount, onExport, onImport }: BackupPanelProps) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setError(null)
    setMessage(null)
    setLoading(true)

    try {
      const mode: 'merge' | 'replace' =
        scriptCount === 0
          ? 'merge'
          : window.confirm(
              'Add imported scripts to your current scripts?\n\n• OK = Add to existing scripts\n• Cancel = Replace all current scripts'
            )
            ? 'merge'
            : 'replace'
      const count = await onImport(file, mode)
      setMessage(
        mode === 'replace'
          ? `Replaced with ${count} script${count === 1 ? '' : 's'} from backup.`
          : `Imported ${count} script${count === 1 ? '' : 's'} successfully.`
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to import backup file.')
    } finally {
      setLoading(false)
      e.target.value = ''
    }
  }

  return (
    <div className="border-t border-luxury-border/50 px-4 py-4 md:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-luxury-ink">Backup & Restore</p>
          <p className="text-xs text-luxury-muted">
            Export all scripts to a file, or import a backup from another device.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setError(null)
              setMessage(null)
              if (scriptCount === 0) {
                setError('No scripts to export yet.')
                return
              }
              onExport()
              setMessage('Backup file downloaded.')
            }}
            disabled={scriptCount === 0}
            className="btn-press flex items-center gap-2 rounded-lg border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-sky-700 hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export Backup
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={loading}
            className="btn-press flex items-center gap-2 rounded-lg border border-luxury-border bg-white px-3 py-2 text-xs font-semibold text-luxury-ink hover:bg-sky-50 disabled:opacity-50"
          >
            <Upload className="h-3.5 w-3.5" />
            {loading ? 'Importing...' : 'Import Backup'}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      </div>
      {message && <p className="mt-2 text-xs font-medium text-emerald-600">{message}</p>}
      {error && <p className="mt-2 text-xs font-medium text-red-500">{error}</p>}
    </div>
  )
}
