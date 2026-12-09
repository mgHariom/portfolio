import type {SkillGroupItem} from '../../hooks/usePortfolioData'
import {SectionHeader} from '../ui/SectionHeader'

interface SkillsSectionProps {
  skillGroups: SkillGroupItem[]
  loading: boolean
}

export function SkillsSection({skillGroups, loading}: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6"
    >
      <SectionHeader
        index="03"
        title="Technical Capabilities & Tooling"
        subtitle="Technologies applied across network blueprints, automated hardening workflows, and defensive builds."
      />

      {loading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="glass-panel h-52 animate-pulse rounded-2xl p-6"
            >
              <div className="h-4 w-44 rounded bg-border-luminous" />
              <div className="mt-5 space-y-3">
                <div className="h-3.5 w-full rounded bg-border-luminous" />
                <div className="h-3.5 w-5/6 rounded bg-border-luminous" />
                <div className="h-3.5 w-3/4 rounded bg-border-luminous" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group._id}
              className="glass-panel min-w-0 rounded-2xl p-6"
            >
              <h3 className="text-sm font-bold tracking-tight text-ink-primary">
                {group.category ?? 'Capabilities'}
              </h3>

              <ul className="mt-4 space-y-3">
                {(group.skills ?? []).map((skill) => (
                  <li
                    key={skill._key}
                    className="flex min-w-0 flex-col items-start gap-1 border-b border-border-luminous pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <span className="min-w-0 break-words text-[13.5px] font-medium text-ink-primary">
                      {skill.name}
                    </span>
                    {skill.tag && (
                      <span className="max-w-full break-words rounded-full border border-border-luminous bg-canvas/35 px-2 py-0.5 font-mono text-[10px] whitespace-normal text-ink-muted">
                        {skill.tag}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
