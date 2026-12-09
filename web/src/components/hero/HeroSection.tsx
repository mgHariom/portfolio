import {motion, useReducedMotion} from 'framer-motion'
import {ArrowUpRight} from 'lucide-react'
import type {ResolvedSiteSettings} from '../../hooks/useSiteSettings'
import {ZeroTrustDiagram} from './ZeroTrustDiagram'

interface HeroSectionProps {
  settings: ResolvedSiteSettings
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function HeroSection({settings}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = prefersReducedMotion
    ? {}
    : {
        initial: {opacity: 0, y: 14},
        animate: {opacity: 1, y: 0},
        transition: {duration: 0.5, ease: EASE_OUT_EXPO},
      }

  return (
    <section
      id="top"
      className="mx-auto w-full max-w-5xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.28fr_0.92fr] lg:gap-12">
        <motion.div {...fadeUp} className="flex flex-col items-start">
          {/* Live Status Pill */}
          <div className="status-pill-emerald mb-6 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5">
            <span
              className={`h-2 w-2 rounded-full ${
                settings.isAvailable ? 'bg-emerald-accent' : 'bg-ink-muted'
              }`}
              style={
                settings.isAvailable
                  ? {boxShadow: '0 0 10px var(--accent-emerald)'}
                  : undefined
              }
            />
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-emerald-text uppercase">
              {settings.availabilityText}
            </span>
          </div>

          {/* Hero Display Headline */}
          <h1 className="max-w-2xl text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-ink-primary sm:text-5xl lg:text-[3.1rem]">
            {settings.heroHeadline}
          </h1>

          {/* Hero Supporting Copy */}
          <p className="mt-5 max-w-[30rem] text-[15px] leading-[1.65] text-ink-secondary sm:text-base">
            {settings.heroSubheadline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="btn-primary-emerald inline-flex items-center rounded-full px-6 py-2.5 text-sm"
            >
              {settings.primaryCtaLabel}
            </a>

            {settings.resumePdfUrl ? (
              <a
                href={settings.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-sm font-medium text-ink-primary"
              >
                <span>{settings.secondaryCtaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-secondary" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Upload your Resume PDF in Sanity Studio under Site Settings"
                className="glass-pill inline-flex cursor-not-allowed items-center rounded-full px-6 py-2.5 text-sm font-medium text-ink-secondary opacity-85"
              >
                {settings.secondaryCtaLabel}
              </button>
            )}
          </div>
        </motion.div>

        {/* Right Column: Interactive Zero-Trust architecture card */}
        <motion.div
          {...(prefersReducedMotion
            ? {}
            : {
                initial: {opacity: 0, y: 18},
                animate: {opacity: 1, y: 0},
                transition: {duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO},
              })}
        >
          <ZeroTrustDiagram />
        </motion.div>
      </div>
    </section>
  )
}
