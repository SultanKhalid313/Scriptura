import { DEFAULT_SCRIPT_TIPS, SCRIPT_STATUSES, type Script, type ScriptLine, type ScriptStatus } from '../types'

export const BACKUP_VERSION = 1

export interface ScriptBackupFile {
  version: number
  app: 'scriptura'
  exportedAt: string
  scripts: Script[]
}

function generateId() {
  return crypto.randomUUID()
}

function isValidStatus(value: unknown): value is ScriptStatus {
  return typeof value === 'string' && SCRIPT_STATUSES.includes(value as ScriptStatus)
}

export function normalizeScript(raw: unknown): Script | null {
  if (!raw || typeof raw !== 'object') return null
  const data = raw as Partial<Script>
  if (!data.name || typeof data.name !== 'string') return null
  if (!Array.isArray(data.lines)) return null

  const lines: ScriptLine[] = data.lines
    .filter((line) => line && typeof line === 'object')
    .map((line) => ({
      id: typeof line.id === 'string' ? line.id : generateId(),
      text: typeof line.text === 'string' ? line.text : '',
      badge: line.badge ?? null,
    }))

  if (lines.length === 0) {
    lines.push({ id: generateId(), text: '', badge: null })
  }

  const now = new Date().toISOString()

  return {
    id: typeof data.id === 'string' ? data.id : generateId(),
    name: data.name.trim(),
    lines,
    status: isValidStatus(data.status) ? data.status : 'idea',
    tips: typeof data.tips === 'string' ? data.tips : DEFAULT_SCRIPT_TIPS,
    createdAt: typeof data.createdAt === 'string' ? data.createdAt : now,
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : now,
  }
}

export function createBackupFile(scripts: Script[]): ScriptBackupFile {
  return {
    version: BACKUP_VERSION,
    app: 'scriptura',
    exportedAt: new Date().toISOString(),
    scripts,
  }
}

export function parseBackupFile(content: string): Script[] {
  const parsed = JSON.parse(content) as ScriptBackupFile | Script[]

  const rawScripts = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.scripts)
      ? parsed.scripts
      : null

  if (!rawScripts) {
    throw new Error('Invalid backup file. No scripts found.')
  }

  const scripts = rawScripts.map(normalizeScript).filter((s): s is Script => s !== null)

  if (scripts.length === 0) {
    throw new Error('No valid scripts found in backup file.')
  }

  return scripts
}

export function cloneScriptsWithNewIds(scripts: Script[]): Script[] {
  return scripts.map((script) => ({
    ...script,
    id: generateId(),
    lines: script.lines.map((line) => ({ ...line, id: generateId() })),
    updatedAt: new Date().toISOString(),
  }))
}

export function downloadBackup(scripts: Script[]) {
  const backup = createBackupFile(scripts)
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const date = new Date().toISOString().slice(0, 10)
  const link = document.createElement('a')
  link.href = url
  link.download = `scriptura-backup-${date}.json`
  link.click()
  URL.revokeObjectURL(url)
}
