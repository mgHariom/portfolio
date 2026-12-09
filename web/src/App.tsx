import {lazy, Suspense, useCallback, useState} from 'react'
import {HeroSection} from './components/hero/HeroSection'
import {AmbientMesh} from './components/layout/AmbientMesh'
import {FloatingNavbar} from './components/layout/FloatingNavbar'
import {Footer} from './components/layout/Footer'
import {AboutTimelineSection} from './components/sections/AboutTimelineSection'
import {ProofOfWorkSection} from './components/sections/ProofOfWorkSection'
import {SecurityLabSection} from './components/sections/SecurityLabSection'
import {SkillsSection} from './components/sections/SkillsSection'
import {usePortfolioData} from './hooks/usePortfolioData'
import {useProjectDrawer} from './hooks/useProjectDrawer'
import {useSiteSettings} from './hooks/useSiteSettings'
import {useTheme} from './hooks/useTheme'

const ContactModal = lazy(() =>
  import('./components/contact/ContactModal').then(({ContactModal}) => ({
    default: ContactModal,
  })),
)

const ProjectDetailDrawer = lazy(() =>
  import('./components/drawer/ProjectDetailDrawer').then(
    ({ProjectDetailDrawer}) => ({default: ProjectDetailDrawer}),
  ),
)

export function App() {
  const {theme, setTheme} = useTheme()
  const {settings} = useSiteSettings()
  const {featuredProjects, labProjects, skillGroups, timelineItems, loading} =
    usePortfolioData()
  const {selectedSlug, openProject, closeProject} = useProjectDrawer()
  const [drawerLoaded, setDrawerLoaded] = useState(() => Boolean(selectedSlug))
  const [contactOpen, setContactOpen] = useState(false)
  const [contactLoaded, setContactLoaded] = useState(false)
  const openProjectDrawer = useCallback(
    (slug: string) => {
      setDrawerLoaded(true)
      openProject(slug)
    },
    [openProject],
  )
  const openContact = useCallback(() => {
    setContactLoaded(true)
    setContactOpen(true)
  }, [])
  const closeContact = useCallback(() => setContactOpen(false), [])

  return (
    <div className="relative isolate min-h-screen text-ink-primary">
      <AmbientMesh />

      <FloatingNavbar
        brandName={settings.brandName}
        theme={theme}
        onSelectTheme={setTheme}
        onOpenContact={openContact}
      />

      <main>
        <HeroSection settings={settings} />

        <ProofOfWorkSection
          projects={featuredProjects}
          loading={loading}
          onSelectProject={openProjectDrawer}
        />

        <SecurityLabSection
          items={labProjects}
          loading={loading}
          onSelectProject={openProjectDrawer}
        />

        <SkillsSection skillGroups={skillGroups} loading={loading} />

        <AboutTimelineSection items={timelineItems} loading={loading} />
      </main>

      <Footer
        settings={settings}
        onOpenContact={openContact}
      />

      {drawerLoaded && (
        <Suspense fallback={null}>
          <ProjectDetailDrawer slug={selectedSlug} onClose={closeProject} />
        </Suspense>
      )}
      {contactLoaded && (
        <Suspense fallback={null}>
          <ContactModal
            isOpen={contactOpen}
            onClose={closeContact}
            contactEmail={settings.email}
          />
        </Suspense>
      )}
    </div>
  )
}

export default App
