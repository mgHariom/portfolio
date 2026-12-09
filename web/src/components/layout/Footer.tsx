import {Mail} from 'lucide-react'
import type {ResolvedSiteSettings} from '../../hooks/useSiteSettings'
import {GitHubIcon, LinkedInIcon} from '../ui/BrandIcons'

interface FooterProps {
  settings: ResolvedSiteSettings
  onOpenContact: () => void
}

export function Footer({settings, onOpenContact}: FooterProps) {
  return (
    <footer className="mx-auto mt-6 w-full max-w-5xl px-4 pb-12 sm:px-6">
      <div className="glass-panel flex flex-col items-start justify-between gap-4 rounded-2xl px-6 py-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-bold tracking-[0.16em] text-ink-primary uppercase">
            {settings.brandName}
          </span>
          <span className="text-xs text-ink-muted">
            Architected &amp; built with React, TypeScript &amp; Sanity CMS
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {settings.githubUrl && (
            <a
              href={settings.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-secondary hover:text-ink-primary"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>
          )}
          {settings.linkedinUrl && (
            <a
              href={settings.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-secondary hover:text-ink-primary"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={onOpenContact}
            className="glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-ink-primary"
          >
            <Mail className="h-3.5 w-3.5 text-emerald-text" />
            <span>Contact Me</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
