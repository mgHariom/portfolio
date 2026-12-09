import {useEffect, useState} from 'react'
import {sanityClient} from '../lib/sanity.client'
import {SITE_SETTINGS_QUERY} from '../lib/sanity.queries'
import type {SITE_SETTINGS_QUERYResult} from '../lib/sanity.types'

export interface ResolvedSiteSettings {
  brandName: string
  availabilityText: string
  isAvailable: boolean
  heroHeadline: string
  heroSubheadline: string
  primaryCtaLabel: string
  secondaryCtaLabel: string
  resumePdfUrl: string | null
  githubUrl: string | null
  linkedinUrl: string | null
  email: string | null
}

export const DEFAULT_SITE_SETTINGS: ResolvedSiteSettings = {
  brandName: 'SEC.LAB',
  availabilityText: 'OPEN TO SUMMER 2027 INTERNSHIPS',
  isAvailable: true,
  heroHeadline:
    '2nd-Year Cybersecurity Student. Building Secure Systems & Defense Tools.',
  heroSubheadline:
    'Explore hands-on defense primers, interactive network simulations, and zero-trust environments built for the modern web.',
  primaryCtaLabel: 'View Projects',
  secondaryCtaLabel: 'Resume',
  resumePdfUrl: null,
  githubUrl: null,
  linkedinUrl: null,
  email: null,
}

function mergeSiteSettings(
  data: SITE_SETTINGS_QUERYResult,
): ResolvedSiteSettings {
  if (!data) {
    return DEFAULT_SITE_SETTINGS
  }

  return {
    brandName: data.brandName?.trim() || DEFAULT_SITE_SETTINGS.brandName,
    availabilityText:
      data.availabilityText?.trim() || DEFAULT_SITE_SETTINGS.availabilityText,
    isAvailable: data.isAvailable ?? DEFAULT_SITE_SETTINGS.isAvailable,
    heroHeadline:
      data.heroHeadline?.trim() || DEFAULT_SITE_SETTINGS.heroHeadline,
    heroSubheadline:
      data.heroSubheadline?.trim() || DEFAULT_SITE_SETTINGS.heroSubheadline,
    primaryCtaLabel:
      data.primaryCtaLabel?.trim() || DEFAULT_SITE_SETTINGS.primaryCtaLabel,
    secondaryCtaLabel:
      data.secondaryCtaLabel?.trim() || DEFAULT_SITE_SETTINGS.secondaryCtaLabel,
    resumePdfUrl: data.resumePdfUrl ?? null,
    githubUrl: data.githubUrl ?? null,
    linkedinUrl: data.linkedinUrl ?? null,
    email: data.email ?? null,
  }
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<ResolvedSiteSettings>(
    DEFAULT_SITE_SETTINGS,
  )
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    sanityClient
      .fetch(SITE_SETTINGS_QUERY)
      .then((data) => {
        if (!cancelled) {
          setSettings(mergeSiteSettings(data))
        }
      })
      .catch(() => {
        // Keep hardcoded fallback copy when CMS is unreachable.
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  return {settings, loading}
}
