export type BadgeType = 'hook' | 'main-content' | 'cta' | 'story' | 'transition' | null

export type ScriptStatus =
  | 'idea'
  | 'draft'
  | 'in-progress'
  | 'ready-to-record'
  | 'recorded'
  | 'posted'

export interface ScriptLine {
  id: string
  text: string
  badge: BadgeType
}

export interface Script {
  id: string
  name: string
  lines: ScriptLine[]
  status: ScriptStatus
  tips: string
  createdAt: string
  updatedAt: string
}

export const DEFAULT_SCRIPT_TIPS = `Hook — Grab attention in the first 3 seconds. Ask a bold question or tease the payoff.

Pacing — Keep each line to one clear idea. Short, punchy sentences work best on camera.

Tone — Write like you speak. Read aloud and rewrite anything that sounds unnatural.

CTA — End with a clear next step: subscribe, comment, or watch another video.

Hook starters:
"What if I told you…"
"Stop scrolling — this changes everything."
"Nobody talks about this, but…"`

export const SCRIPT_STATUSES: ScriptStatus[] = [
  'idea',
  'draft',
  'in-progress',
  'ready-to-record',
  'recorded',
  'posted',
]

export const STATUS_CONFIG: Record<
  ScriptStatus,
  {
    label: string
    color: string
    bg: string
    border: string
    dot: string
    ring: string
    accent: string
  }
> = {
  idea: {
    label: 'Idea',
    color: 'text-violet-700',
    bg: 'bg-violet-50',
    border: 'border-violet-200',
    dot: 'bg-violet-400',
    ring: 'ring-violet-100',
    accent: 'from-violet-400/20',
  },
  draft: {
    label: 'Draft',
    color: 'text-slate-600',
    bg: 'bg-slate-50',
    border: 'border-slate-200',
    dot: 'bg-slate-400',
    ring: 'ring-slate-100',
    accent: 'from-slate-300/20',
  },
  'in-progress': {
    label: 'In Progress',
    color: 'text-sky-700',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    dot: 'bg-sky-500',
    ring: 'ring-sky-100',
    accent: 'from-sky-400/25',
  },
  'ready-to-record': {
    label: 'Ready to Record',
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    dot: 'bg-emerald-500',
    ring: 'ring-emerald-100',
    accent: 'from-emerald-400/20',
  },
  recorded: {
    label: 'Recorded',
    color: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
    ring: 'ring-amber-100',
    accent: 'from-amber-400/20',
  },
  posted: {
    label: 'Posted',
    color: 'text-rose-700',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    dot: 'bg-rose-500',
    ring: 'ring-rose-100',
    accent: 'from-rose-400/20',
  },
}

export const BADGE_CONFIG: Record<
  Exclude<BadgeType, null>,
  { label: string; color: string; bg: string; border: string; dot: string }
> = {
  hook: {
    label: 'Hook',
    color: 'text-sky-700',
    bg: 'bg-sky-100',
    border: 'border-sky-200',
    dot: 'bg-sky-500',
  },
  'main-content': {
    label: 'Main Content',
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    dot: 'bg-emerald-500',
  },
  cta: {
    label: 'CTA',
    color: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
  },
  story: {
    label: 'Story',
    color: 'text-violet-700',
    bg: 'bg-violet-50',
    border: 'border-violet-200',
    dot: 'bg-violet-500',
  },
  transition: {
    label: 'Transition',
    color: 'text-teal-700',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    dot: 'bg-teal-500',
  },
}
