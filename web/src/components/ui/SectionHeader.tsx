interface SectionHeaderProps {
  index: string
  title: string
  subtitle?: string
}

export function SectionHeader({index, title, subtitle}: SectionHeaderProps) {
  return (
    <div className="mb-7 flex flex-col gap-2">
      <div className="flex items-center gap-2.5">
        <span className="font-mono text-xs font-semibold tracking-[0.16em] text-emerald-text uppercase">
          {index} /
        </span>
        <h2 className="text-xl font-bold tracking-tight text-ink-primary sm:text-2xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary">
          {subtitle}
        </p>
      )}
    </div>
  )
}
