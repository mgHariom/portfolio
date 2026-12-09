import {useCallback, useEffect, useState} from 'react'

const QUERY_PARAM = 'project'

function readProjectSlugFromUrl(): string | null {
  if (typeof window === 'undefined') {
    return null
  }
  const params = new URLSearchParams(window.location.search)
  const value = params.get(QUERY_PARAM)?.trim()
  return value ? value : null
}

export function useProjectDrawer() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    readProjectSlugFromUrl,
  )

  useEffect(() => {
    const handlePopState = () => {
      setSelectedSlug(readProjectSlugFromUrl())
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const openProject = useCallback((slug: string) => {
    if (!slug) return
    const url = new URL(window.location.href)
    url.searchParams.set(QUERY_PARAM, slug)
    window.history.pushState({project: slug}, '', url.toString())
    setSelectedSlug(slug)
  }, [])

  const closeProject = useCallback(() => {
    const url = new URL(window.location.href)
    url.searchParams.delete(QUERY_PARAM)
    window.history.pushState({}, '', url.toString())
    setSelectedSlug(null)
  }, [])

  return {
    selectedSlug,
    openProject,
    closeProject,
  }
}
