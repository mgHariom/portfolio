import type {TimelineItemEntry} from '../../hooks/usePortfolioData'
import {SectionHeader} from '../ui/SectionHeader'

interface AboutTimelineSectionProps {
  items: TimelineItemEntry[]
  loading: boolean
}

export function AboutTimelineSection({
  items,
  loading,
}: AboutTimelineSectionProps) {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6"
    >
      <SectionHeader
        index="04"
        title="Experience & Academic Foundation"
        subtitle="Supporting M.Sc. Cybersecurity operations at RACE, REVA University while building toward Summer 2027 cloud security & DevSevOps internships."
      />

      {loading ? (
        <div className="space-y-4">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="glass-panel h-36 animate-pulse rounded-2xl p-6"
            >
              <div className="h-4 w-56 rounded bg-border-luminous" />
              <div className="mt-3 h-3.5 w-40 rounded bg-border-luminous" />
              <div className="mt-4 h-3.5 w-full rounded bg-border-luminous" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <article
              key={item._id}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="status-pill-emerald rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-text uppercase">
                    {item.type ?? 'Milestone'}
                  </span>
                  <span className="text-xs font-medium text-ink-muted">
                    {item.organization}
                  </span>
                </div>

                {item.period && (
                  <span className="font-mono text-xs text-ink-muted">
                    {item.period}
                  </span>
                )}
              </div>

              <h3 className="mt-3 text-base font-bold tracking-tight text-ink-primary">
                {item.title}
              </h3>

              {(item.highlights ?? []).length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {(item.highlights ?? []).map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-accent"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
