import {Menu, Moon, Sun, X} from 'lucide-react'
import {useState} from 'react'
import type {ThemeMode} from '../../hooks/useTheme'

interface FloatingNavbarProps {
  brandName: string
  theme: ThemeMode
  onSelectTheme: (theme: ThemeMode) => void
  onOpenContact: () => void
}

const NAV_LINKS = [
  {href: '#projects', label: '01. Projects'},
  {href: '#security-lab', label: '02. Security Lab'},
  {href: '#skills', label: '03. Skills'},
  {href: '#about', label: '04. About'},
] as const

export function FloatingNavbar({
  brandName,
  theme,
  onSelectTheme,
  onOpenContact,
}: FloatingNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-5 z-40 mx-auto w-full max-w-5xl px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="glass-panel flex items-center justify-between rounded-2xl px-5 py-3"
      >
        <a
          href="#top"
          className="font-mono text-sm font-bold tracking-[0.16em] text-ink-primary uppercase transition-opacity hover:opacity-85 sm:text-[15px]"
        >
          {brandName}
        </a>

        <ul className="hidden items-center gap-6 md:flex lg:gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-medium tracking-tight text-ink-secondary transition-colors hover:text-ink-primary lg:text-[13px]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* Dual Sun / Moon theme switcher matching mockup */}
          <div
            role="group"
            aria-label="Color theme"
            className="flex items-center gap-1"
          >
            <button
              type="button"
              onClick={() => onSelectTheme('light')}
              aria-label="Activate Frosted Alabaster light theme"
              aria-pressed={theme === 'light'}
              className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors ${
                theme === 'light'
                  ? 'text-ink-primary'
                  : 'text-ink-muted hover:text-ink-secondary'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onSelectTheme('dark')}
              aria-label="Activate Obsidian Glass dark theme"
              aria-pressed={theme === 'dark'}
              className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors ${
                theme === 'dark'
                  ? 'text-ink-primary'
                  : 'text-ink-muted hover:text-ink-secondary'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="glass-pill cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium text-ink-primary sm:text-[13px]"
          >
            Contact Me
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink-secondary transition-colors hover:text-ink-primary md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="glass-panel mt-2 rounded-2xl p-4 md:hidden">
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-glass-hover hover:text-ink-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
