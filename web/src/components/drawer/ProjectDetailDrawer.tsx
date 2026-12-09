import {AnimatePresence, motion, useReducedMotion} from 'framer-motion'
import {ExternalLink, X} from 'lucide-react'
import {useEffect, useRef, useState} from 'react'
import {sanityClient} from '../../lib/sanity.client'
import {PROJECT_BY_SLUG_QUERY} from '../../lib/sanity.queries'
import type {PROJECT_BY_SLUG_QUERYResult} from '../../lib/sanity.types'
import {GitHubIcon} from '../ui/BrandIcons'
import {StatusIndicator} from '../ui/StatusIndicator'
import {PortableTextRenderer} from './PortableTextRenderer'
import {TlsInteractivePrimer} from './TlsInteractivePrimer'

interface ProjectDetailDrawerProps {
  slug: string | null
  onClose: () => void
}

const FALLBACK_DETAILS: Record<
  string,
  NonNullable<PROJECT_BY_SLUG_QUERYResult>
> = {
  'pcap-traffic-analyzer': {
    _id: 'fallback-pcap',
    orderRank: '01',
    title: 'PCAP Traffic Analyzer',
    slug: 'pcap-traffic-analyzer',
    category: 'Build',
    status: 'Active',
    featured: true,
    summary:
      'Lightweight packet inspection CLI flagging anomalous DNS tunneling, SYN floods, and cleartext credential leaks.',
    techStack: ['Python', 'Wireshark'],
    interactiveWidget: 'none',
    repoUrl: null,
    liveUrl: null,
    writeup: [
      {
        _type: 'block',
        _key: 'pcap1',
        style: 'h2',
        children: [
          {
            _type: 'span',
            _key: 'pcap1s',
            text: 'Architecture & Detection Pipeline',
          },
        ],
        markDefs: [],
      },
      {
        _type: 'block',
        _key: 'pcap2',
        style: 'normal',
        children: [
          {
            _type: 'span',
            _key: 'pcap2s',
            text: 'Parses libpcap captures into structured flow telemetry and flags high-entropy DNS queries, half-open TCP SYN bursts, and unencrypted HTTP/FTP authentication attempts.',
          },
        ],
        markDefs: [],
      },
      {
        _type: 'code',
        _key: 'pcap3',
        language: 'python',
        filename: 'analyzer/syn_detector.py',
        code: 'def detect_syn_flood(packets, threshold: int = 120) -> list[str]:\n    syn_counts: dict[str, int] = {}\n    for pkt in packets:\n        if pkt.has_syn and not pkt.has_ack:\n            syn_counts[pkt.src_ip] = syn_counts.get(pkt.src_ip, 0) + 1\n    return [ip for ip, count in syn_counts.items() if count >= threshold]',
      },
    ],
  },
  'tls-handshake-primer': {
    _id: 'fallback-tls',
    orderRank: '02',
    title: 'TLS Handshake Primer',
    slug: 'tls-handshake-primer',
    category: 'Primer',
    status: 'Completed',
    featured: true,
    summary:
      'Interactive TLS 1.3 state-machine walkthrough inspecting ClientHello, X25519 key exchange, and encrypted certificates.',
    techStack: ['Go', 'TLS'],
    interactiveWidget: 'tls-handshake',
    repoUrl: null,
    liveUrl: null,
    writeup: [
      {
        _type: 'block',
        _key: 'tls1',
        style: 'h2',
        children: [
          {
            _type: 'span',
            _key: 'tls1s',
            text: 'Why TLS 1.3 Cuts Handshake Latency',
          },
        ],
        markDefs: [],
      },
      {
        _type: 'block',
        _key: 'tls2',
        style: 'normal',
        children: [
          {
            _type: 'span',
            _key: 'tls2s',
            text: 'TLS 1.3 removes legacy RSA key transport and completes authenticated key exchange in 1-RTT using ephemeral ECDHE (X25519) key shares directly inside ClientHello and ServerHello.',
          },
        ],
        markDefs: [],
      },
      {
        _type: 'code',
        _key: 'tls3',
        language: 'go',
        filename: 'cmd/probe/tls_inspect.go',
        code: 'cfg := &tls.Config{\n\tMinVersion: tls.VersionTLS13,\n\tCurvePreferences: []tls.CurveID{tls.X25519},\n}\nconn, err := tls.Dial("tcp", "example.com:443", cfg)',
      },
    ],
  },
  'home-siem-ad-lab': {
    _id: 'fallback-siem',
    orderRank: '03',
    title: 'Home SIEM & AD Lab',
    slug: 'home-siem-ad-lab',
    category: 'Lab',
    status: 'Active',
    featured: true,
    summary:
      'Segmented Proxmox Active Directory lab monitored by Wazuh and Sysmon to test detection rules against lateral movement.',
    techStack: ['Wazuh', 'Home Lab'],
    interactiveWidget: 'none',
    repoUrl: null,
    liveUrl: null,
    writeup: [
      {
        _type: 'block',
        _key: 'siem1',
        style: 'h2',
        children: [
          {
            _type: 'span',
            _key: 'siem1s',
            text: 'Lab Topology & Telemetry',
          },
        ],
        markDefs: [],
      },
      {
        _type: 'block',
        _key: 'siem2',
        style: 'normal',
        children: [
          {
            _type: 'span',
            _key: 'siem2s',
            text: 'Isolated VLANs separate the Domain Controller, Windows 11 endpoints with Sysmon, and an Ubuntu Wazuh manager to validate Kerberoasting and privilege-escalation alerts.',
          },
        ],
        markDefs: [],
      },
    ],
  },
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function ProjectDetailDrawer({slug, onClose}: ProjectDetailDrawerProps) {
  const prefersReducedMotion = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const [project, setProject] = useState<PROJECT_BY_SLUG_QUERYResult>(null)
  const [loading, setLoading] = useState(false)

  // Fetch selected project details from Sanity when slug changes.
  useEffect(() => {
    if (!slug) {
      setProject(null)
      return
    }

    let cancelled = false
    setLoading(true)

    sanityClient
      .fetch(PROJECT_BY_SLUG_QUERY, {slug})
      .then((data) => {
        if (!cancelled) {
          setProject(data ?? FALLBACK_DETAILS[slug] ?? null)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setProject(FALLBACK_DETAILS[slug] ?? null)
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [slug])

  // Manage body scroll lock, Escape closing, and focus trapping.
  useEffect(() => {
    if (!slug) return

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 10)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )

      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocusRef.current?.focus()
    }
  }, [onClose, slug])

  return (
    <AnimatePresence>
      {slug && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            onClick={onClose}
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: {opacity: 0},
                  animate: {opacity: 1},
                  exit: {opacity: 0},
                  transition: {duration: 0.2},
                })}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          {/* Right-Anchored Frosted Glass Panel */}
          <motion.div
            ref={panelRef}
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: {x: '100%'},
                  animate: {x: 0},
                  exit: {x: '100%'},
                  transition: {duration: 0.32, ease: EASE_OUT_EXPO},
                })}
            className="glass-panel relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-y-0 border-r-0 p-6 sm:p-8"
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-border-luminous pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {project?.orderRank && (
                    <span className="font-mono text-xs font-semibold text-ink-muted">
                      {project.orderRank} /
                    </span>
                  )}
                  {project?.category && (
                    <span className="status-pill-emerald rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-text uppercase">
                      {project.category}
                    </span>
                  )}
                  {project?.status && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-secondary">
                      <StatusIndicator status={project.status} />
                      {project.status}
                    </span>
                  )}
                </div>

                <h2
                  id="drawer-project-title"
                  className="mt-2.5 text-xl font-bold tracking-tight text-ink-primary sm:text-2xl"
                >
                  {loading
                    ? 'Loading project write-up...'
                    : (project?.title ?? 'Project Not Found')}
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {project?.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title ?? 'project'} on GitHub`}
                    className="glass-pill inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-ink-primary"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3 text-ink-secondary" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Add a Repository URL to this project in Sanity Studio"
                    aria-label="GitHub repository URL is not configured"
                    className="glass-pill inline-flex h-9 cursor-not-allowed items-center gap-1.5 rounded-full px-3 text-xs font-medium text-ink-muted opacity-60"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </button>
                )}
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project drawer"
                  className="glass-pill inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-secondary hover:text-ink-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            {loading ? (
              <div className="mt-6 space-y-4">
                <div className="h-4 w-full animate-pulse rounded bg-border-luminous" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-border-luminous" />
                <div className="h-40 w-full animate-pulse rounded-2xl bg-border-luminous" />
              </div>
            ) : project ? (
              <div className="mt-6 space-y-6">
                {project.summary && (
                  <p className="text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                    {project.summary}
                  </p>
                )}

                {/* Tech Stack & External Links */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {(project.techStack ?? []).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border-luminous bg-canvas/40 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary-emerald inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Embedded Interactive Widget */}
                {project.interactiveWidget === 'tls-handshake' && (
                  <TlsInteractivePrimer />
                )}

                {/* Rich Portable Text Write-Up */}
                {project.writeup && project.writeup.length > 0 && (
                  <div className="border-t border-border-luminous pt-2">
                    <PortableTextRenderer value={project.writeup} />
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-8 rounded-2xl border border-border-luminous p-6 text-sm text-ink-secondary">
                No write-up matched <code className="font-mono">{slug}</code>.
                Check that the document is published in Sanity Studio.
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
