import {useEffect, useState} from 'react'
import {sanityClient} from '../lib/sanity.client'
import {
  FEATURED_PROJECTS_QUERY,
  LAB_PROJECTS_QUERY,
  SKILL_GROUPS_QUERY,
  TIMELINE_ITEMS_QUERY,
} from '../lib/sanity.queries'
import type {
  FEATURED_PROJECTS_QUERYResult,
  LAB_PROJECTS_QUERYResult,
  SKILL_GROUPS_QUERYResult,
  TIMELINE_ITEMS_QUERYResult,
} from '../lib/sanity.types'

export type ProjectCardItem = FEATURED_PROJECTS_QUERYResult[number]
export type LabProjectItem = LAB_PROJECTS_QUERYResult[number]
export type SkillGroupItem = SKILL_GROUPS_QUERYResult[number]
export type TimelineItemEntry = TIMELINE_ITEMS_QUERYResult[number]

const FALLBACK_FEATURED_PROJECTS: FEATURED_PROJECTS_QUERYResult = [
  {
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
  },
  {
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
  },
  {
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
  },
]

const FALLBACK_LAB_PROJECTS: LAB_PROJECTS_QUERYResult =
  FALLBACK_FEATURED_PROJECTS.filter(
    (item) => item.category === 'Lab' || item.category === 'Primer',
  )

const FALLBACK_SKILL_GROUPS: SKILL_GROUPS_QUERYResult = [
  {
    _id: 'fallback-secops',
    order: 1,
    category: 'Security Operations & Networking',
    skills: [
      {_key: 'sk1', name: 'Wireshark & PCAP Analysis', tag: 'Traffic Forensics'},
      {_key: 'sk2', name: 'Wazuh SIEM & Sysmon', tag: 'Detection Engineering'},
      {_key: 'sk3', name: 'TLS 1.3 / TCP-IP / DNS', tag: 'Protocol Security'},
      {_key: 'sk4', name: 'Active Directory Hardening', tag: 'IAM & Lab Ops'},
    ],
  },
  {
    _id: 'fallback-lang',
    order: 2,
    category: 'Languages & Systems',
    skills: [
      {_key: 'sk5', name: 'Python', tag: 'Automation & Parsers'},
      {_key: 'sk6', name: 'Go', tag: 'Network Tooling'},
      {_key: 'sk7', name: 'TypeScript & React', tag: 'Secure Web UI'},
      {_key: 'sk8', name: 'Linux & Bash', tag: 'Systems Admin'},
    ],
  },
  {
    _id: 'fallback-infra',
    order: 3,
    category: 'Infrastructure & Tooling',
    skills: [
      {_key: 'sk9', name: 'Proxmox & Virtualization', tag: 'Isolated Labs'},
      {_key: 'sk10', name: 'Docker & Containers', tag: 'Sandboxed Services'},
      {_key: 'sk11', name: 'Git & CI/CD', tag: 'Version Control'},
      {
        _key: 'sk12',
        name: 'Cloudflare & Security Headers',
        tag: 'Edge Defense',
      },
    ],
  },
]

const FALLBACK_TIMELINE: TIMELINE_ITEMS_QUERYResult = [
  {
    _id: 'fallback-edu',
    order: 1,
    type: 'Education',
    title: 'B.S. in Cybersecurity / Computer Science (2nd Year)',
    organization: 'University Cybersecurity Program',
    period: '2025 – Present',
    highlights: [
      'Coursework in Computer Networks, Operating Systems, Cryptography, and Secure Software Engineering',
      'Active member of the campus defensive security & CTF lab group',
    ],
  },
  {
    _id: 'fallback-cert',
    order: 2,
    type: 'Certification',
    title: 'CompTIA Security+ (In Progress) / Home Lab Milestones',
    organization: 'Self-Directed Security Engineering',
    period: '2026',
    highlights: [
      'Engineered segmented Proxmox Active Directory + Wazuh detection lab',
      'Built open-source PCAP anomaly detector and interactive TLS 1.3 protocol primer',
    ],
  },
]

export interface PortfolioDataState {
  featuredProjects: FEATURED_PROJECTS_QUERYResult
  labProjects: LAB_PROJECTS_QUERYResult
  skillGroups: SKILL_GROUPS_QUERYResult
  timelineItems: TIMELINE_ITEMS_QUERYResult
  loading: boolean
  usingFallback: boolean
}

export function usePortfolioData(): PortfolioDataState {
  const [featuredProjects, setFeaturedProjects] =
    useState<FEATURED_PROJECTS_QUERYResult>([])
  const [labProjects, setLabProjects] = useState<LAB_PROJECTS_QUERYResult>([])
  const [skillGroups, setSkillGroups] = useState<SKILL_GROUPS_QUERYResult>([])
  const [timelineItems, setTimelineItems] =
    useState<TIMELINE_ITEMS_QUERYResult>([])
  const [loading, setLoading] = useState(true)
  const [usingFallback, setUsingFallback] = useState(false)

  useEffect(() => {
    let cancelled = false

    Promise.all([
      sanityClient.fetch(FEATURED_PROJECTS_QUERY),
      sanityClient.fetch(LAB_PROJECTS_QUERY),
      sanityClient.fetch(SKILL_GROUPS_QUERY),
      sanityClient.fetch(TIMELINE_ITEMS_QUERY),
    ])
      .then(([featured, labs, skills, timeline]) => {
        if (cancelled) return

        const hasFeatured = featured.length > 0
        const hasLabs = labs.length > 0
        const hasSkills = skills.length > 0
        const hasTimeline = timeline.length > 0

        setFeaturedProjects(hasFeatured ? featured : FALLBACK_FEATURED_PROJECTS)
        setLabProjects(hasLabs ? labs : FALLBACK_LAB_PROJECTS)
        setSkillGroups(hasSkills ? skills : FALLBACK_SKILL_GROUPS)
        setTimelineItems(hasTimeline ? timeline : FALLBACK_TIMELINE)
        setUsingFallback(
          !hasFeatured || !hasLabs || !hasSkills || !hasTimeline,
        )
      })
      .catch(() => {
        if (cancelled) return
        setFeaturedProjects(FALLBACK_FEATURED_PROJECTS)
        setLabProjects(FALLBACK_LAB_PROJECTS)
        setSkillGroups(FALLBACK_SKILL_GROUPS)
        setTimelineItems(FALLBACK_TIMELINE)
        setUsingFallback(true)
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

  return {
    featuredProjects,
    labProjects,
    skillGroups,
    timelineItems,
    loading,
    usingFallback,
  }
}
