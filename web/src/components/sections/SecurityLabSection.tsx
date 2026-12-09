import {ArrowRight, ExternalLink} from 'lucide-react'
import type {LabProjectItem} from '../../hooks/usePortfolioData'
import {GitHubIcon} from '../ui/BrandIcons'
import {SectionHeader} from '../ui/SectionHeader'
import {StatusIndicator} from '../ui/StatusIndicator'

interface SecurityLabSectionProps {
  items: LabProjectItem[]
  loading: boolean
  onSelectProject: (slug: string) => void
}

export function SecurityLabSection({
  items,
  loading,
  onSelectProject,
}: SecurityLabSectionProps) {
  return (
    <section
      id="security-lab"
      className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6"
    >
      <SectionHeader
        index="02"
        title="Labs, Builds & Technical Primers"
        subtitle="Hands-on security labs, hardening workflows, and Technical Writeups."
      />

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="glass-panel h-40 animate-pulse rounded-2xl p-6"
            >
              <div className="h-4 w-48 rounded bg-border-luminous" />
              <div className="mt-4 h-3.5 w-full rounded bg-border-luminous" />
              <div className="mt-2 h-3.5 w-2/3 rounded bg-border-luminous" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((item, idx) => {
            const slug = item.slug ?? ''
            const rank = item.orderRank ?? String(idx + 1).padStart(2, '0')
            const tags = item.techStack ?? []

            return (
              <article
                key={item._id}
                className="glass-panel-interactive flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-ink-muted">
                        {rank} /
                      </span>
                      <span className="status-pill-emerald rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-text uppercase">
                        {item.category ?? 'Lab'}
                      </span>
                    </div>
                    <StatusIndicator status={item.status} />
                  </div>

                  <h3 className="mt-3 text-base font-bold tracking-tight text-ink-primary">
                    {item.title ?? 'Untitled Lab'}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-luminous pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border-luminous bg-canvas/35 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5">
                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${item.title ?? 'project'} source repository`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-luminous text-ink-secondary transition-colors hover:text-ink-primary"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo for ${item.title ?? 'project'}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-luminous text-ink-secondary transition-colors hover:text-ink-primary"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {slug && (
                      <button
                        type="button"
                        onClick={() => onSelectProject(slug)}
                        className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs font-semibold text-emerald-text transition-opacity hover:opacity-85"
                      >
                        <span>Inspect</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
