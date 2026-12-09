import {motion, useReducedMotion} from 'framer-motion'
import type {ProjectCardItem} from '../../hooks/usePortfolioData'
import {StatusIndicator} from '../ui/StatusIndicator'

interface ProofOfWorkSectionProps {
  projects: ProjectCardItem[]
  loading: boolean
  onSelectProject: (slug: string) => void
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function ProofOfWorkSection({
  projects,
  loading,
  onSelectProject,
}: ProofOfWorkSectionProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="projects"
      aria-label="Featured Proof-of-Work Builds and Labs"
      className="mx-auto w-full max-w-5xl px-4 pt-4 pb-16 sm:px-6"
    >
      {loading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[0, 1, 2].map((skeletonIdx) => (
            <div
              key={skeletonIdx}
              className="glass-panel h-44 animate-pulse rounded-2xl p-6"
            >
              <div className="flex items-center justify-between">
                <div className="h-4 w-44 rounded bg-border-luminous" />
                <div className="h-2.5 w-2.5 rounded-full bg-border-luminous" />
              </div>
              <div className="mt-4 h-3.5 w-full rounded bg-border-luminous" />
              <div className="mt-2 h-3.5 w-4/5 rounded bg-border-luminous" />
              <div className="mt-7 flex gap-2">
                <div className="h-5 w-16 rounded-full bg-border-luminous" />
                <div className="h-5 w-20 rounded-full bg-border-luminous" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {projects.map((project, idx) => {
            const slug = project.slug ?? ''
            const rank = project.orderRank ?? String(idx + 1).padStart(2, '0')
            const tags = project.techStack ?? []

            return (
              <motion.button
                key={project._id}
                type="button"
                onClick={() => {
                  if (slug) onSelectProject(slug)
                }}
                disabled={!slug}
                {...(prefersReducedMotion
                  ? {}
                  : {
                      initial: {opacity: 0, y: 14},
                      animate: {opacity: 1, y: 0},
                      transition: {
                        duration: 0.45,
                        delay: idx * 0.07,
                        ease: EASE_OUT_EXPO,
                      },
                      whileHover: {y: -3},
                    })}
                className="glass-panel-interactive group flex h-full cursor-pointer flex-col justify-between rounded-2xl p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-accent disabled:cursor-default"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[15px] font-bold tracking-tight text-ink-primary">
                      <span className="mr-1.5 font-mono text-sm font-medium text-ink-muted">
                        {rank} /
                      </span>
                      <span className="transition-colors group-hover:text-emerald-text">
                        {project.title ?? 'Untitled Build'}
                      </span>
                    </h3>
                    <div className="pt-1">
                      <StatusIndicator status={project.status} />
                    </div>
                  </div>

                  <p className="mt-3 line-clamp-2 text-[13.5px] leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>
                </div>

                {tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border-luminous bg-canvas/35 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.button>
            )
          })}
        </div>
      )}
    </section>
  )
}
