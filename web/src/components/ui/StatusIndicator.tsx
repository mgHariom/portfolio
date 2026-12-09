interface StatusIndicatorProps {
  status: 'Active' | 'Completed' | 'In Progress' | null | undefined
}

export function StatusIndicator({status}: StatusIndicatorProps) {
  const label = status ?? 'Active'
  const isEmerald = label === 'Active' || label === 'Completed'

  return (
    <span
      role="img"
      title={label}
      aria-label={`Status: ${label}`}
      className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${
        isEmerald ? 'bg-emerald-accent' : 'bg-amber-400'
      }`}
      style={{
        boxShadow: isEmerald
          ? '0 0 12px var(--accent-emerald)'
          : '0 0 10px rgba(251, 191, 36, 0.55)',
      }}
    />
  )
}
