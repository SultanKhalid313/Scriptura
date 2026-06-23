import { createContext, useContext, type ReactNode } from 'react'
import { useScripts } from '../hooks/useScripts'

type ScriptsContextValue = ReturnType<typeof useScripts>

const ScriptsContext = createContext<ScriptsContextValue | null>(null)

export function ScriptsProvider({ children }: { children: ReactNode }) {
  const value = useScripts()
  return <ScriptsContext.Provider value={value}>{children}</ScriptsContext.Provider>
}

export function useScriptsContext() {
  const ctx = useContext(ScriptsContext)
  if (!ctx) throw new Error('useScriptsContext must be used within ScriptsProvider')
  return ctx
}
