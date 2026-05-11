const EXPERT_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  H: { bg: 'bg-indigo-100', text: 'text-indigo-700', label: 'Hormozi' },
  S: { bg: 'bg-amber-100',  text: 'text-amber-700',  label: 'Suby'    },
  J: { bg: 'bg-emerald-100',text: 'text-emerald-700',label: 'Stark'   },
  P: { bg: 'bg-rose-100',   text: 'text-rose-700',   label: 'patio11' },
}

export function ExpertBadge({ tag }: { tag: string }) {
  const c = EXPERT_COLORS[tag]
  if (!c) return null
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${c.bg} ${c.text}`}>
      {c.label}
    </span>
  )
}

export function parseTask(raw: string): { text: string; tags: string[] } {
  const tags: string[] = []
  const text = raw.replace(/\[([HSJP])\]/g, (_, tag) => {
    tags.push(tag)
    return ''
  }).trim()
  return { text, tags }
}
