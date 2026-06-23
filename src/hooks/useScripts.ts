import { useCallback, useEffect, useState } from 'react'
import type { Script, ScriptLine, ScriptStatus } from '../types'
import { DEFAULT_SCRIPT_TIPS } from '../types'
import { cloneScriptsWithNewIds, downloadBackup, parseBackupFile } from '../utils/backup'

const STORAGE_KEY = 'scriptura-scripts'

function loadScripts(): Script[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: Script[] = raw ? JSON.parse(raw) : []
    return parsed.map((script) => ({
      ...script,
      status: script.status ?? 'idea',
      tips: script.tips ?? DEFAULT_SCRIPT_TIPS,
    }))
  } catch {
    return []
  }
}

function saveScripts(scripts: Script[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scripts))
}

function generateId() {
  return crypto.randomUUID()
}

export function useScripts() {
  const [scripts, setScripts] = useState<Script[]>(loadScripts)

  useEffect(() => {
    saveScripts(scripts)
  }, [scripts])

  const createScript = useCallback((name: string) => {
    const now = new Date().toISOString()
    const script: Script = {
      id: generateId(),
      name: name.trim(),
      lines: [{ id: generateId(), text: '', badge: null }],
      status: 'idea',
      tips: DEFAULT_SCRIPT_TIPS,
      createdAt: now,
      updatedAt: now,
    }
    setScripts((prev) => [script, ...prev])
    return script
  }, [])

  const deleteScript = useCallback((id: string) => {
    setScripts((prev) => prev.filter((s) => s.id !== id))
  }, [])

  const updateScript = useCallback(
    (id: string, updates: Partial<Pick<Script, 'name' | 'lines' | 'status' | 'tips'>>) => {
      setScripts((prev) =>
        prev.map((s) =>
          s.id === id ? { ...s, ...updates, updatedAt: new Date().toISOString() } : s
        )
      )
    },
    []
  )

  const updateStatus = useCallback((id: string, status: ScriptStatus) => {
    updateScript(id, { status })
  }, [updateScript])

  const getScript = useCallback(
    (id: string) => scripts.find((s) => s.id === id),
    [scripts]
  )

  const updateLine = useCallback(
    (scriptId: string, lineId: string, updates: Partial<ScriptLine>) => {
      setScripts((prev) =>
        prev.map((s) => {
          if (s.id !== scriptId) return s
          return {
            ...s,
            lines: s.lines.map((l) => (l.id === lineId ? { ...l, ...updates } : l)),
            updatedAt: new Date().toISOString(),
          }
        })
      )
    },
    []
  )

  const addLineAfter = useCallback((scriptId: string, afterLineId: string) => {
    const newLine: ScriptLine = { id: generateId(), text: '', badge: null }
    setScripts((prev) =>
      prev.map((s) => {
        if (s.id !== scriptId) return s
        const idx = s.lines.findIndex((l) => l.id === afterLineId)
        const lines = [...s.lines]
        lines.splice(idx + 1, 0, newLine)
        return { ...s, lines, updatedAt: new Date().toISOString() }
      })
    )
    return newLine.id
  }, [])

  const removeLine = useCallback((scriptId: string, lineId: string) => {
    setScripts((prev) =>
      prev.map((s) => {
        if (s.id !== scriptId) return s
        const lines = s.lines.filter((l) => l.id !== lineId)
        if (lines.length === 0) {
          lines.push({ id: generateId(), text: '', badge: null })
        }
        return { ...s, lines, updatedAt: new Date().toISOString() }
      })
    )
  }, [])

  const exportAllScripts = useCallback(() => {
    downloadBackup(scripts)
  }, [scripts])

  const importScriptsFromFile = useCallback(async (file: File, mode: 'merge' | 'replace') => {
    const content = await file.text()
    const imported = parseBackupFile(content)

    if (mode === 'replace') {
      setScripts(imported)
      return imported.length
    }

    const merged = [...cloneScriptsWithNewIds(imported), ...scripts]
    setScripts(merged)
    return imported.length
  }, [scripts])

  return {
    scripts,
    createScript,
    deleteScript,
    updateScript,
    updateStatus,
    getScript,
    updateLine,
    addLineAfter,
    removeLine,
    exportAllScripts,
    importScriptsFromFile,
  }
}
