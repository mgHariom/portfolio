import {motion, useReducedMotion} from 'framer-motion'
import {ShieldAlert, ShieldCheck, ShieldX} from 'lucide-react'
import {useState} from 'react'

type RingId = 'untrusted' | 'identity' | 'policy' | 'core'
type ScenarioId = 'verified' | 'unpatched' | 'anomalous'

interface TrustRing {
  id: RingId
  title: string
  radius: number
  question: string
  controls: string
}

interface PolicyScenario {
  id: ScenarioId
  label: string
  result: string
  pulsePath: number[]
  stopRing: RingId | null
  tone: 'emerald' | 'amber' | 'red'
}

const RINGS: readonly TrustRing[] = [
  {
    id: 'untrusted',
    title: 'Untrusted Context',
    radius: 96,
    question:
      'What is the origin, device posture, and integrity of the incoming request?',
    controls: 'Device Posture Check • TLS Validation • Zero Implicit Trust',
  },
  {
    id: 'identity',
    title: 'Identity & Auth',
    radius: 72,
    question:
      'Can the user or workload cryptographically prove who they are right now?',
    controls: 'Short-Lived Tokens • Strong AuthN • Workload Identity',
  },
  {
    id: 'policy',
    title: 'Policy Engine — PDP/PEP',
    radius: 48,
    question:
      'Does this verified identity have explicit least-privilege permission for this exact resource?',
    controls:
      'RBAC / ABAC Policy • Micro-Segmentation • Dynamic Risk Evaluation',
  },
  {
    id: 'core',
    title: 'Protected Workload & Data',
    radius: 25,
    question:
      'If an upstream control is bypassed, is the asset still isolated, encrypted, and scoped?',
    controls:
      'Ephemeral Access • Encryption at Rest & Transit • Blast-Radius Containment',
  },
]

const SCENARIOS: readonly PolicyScenario[] = [
  {
    id: 'verified',
    label: 'Verified + Compliant',
    result: '200 PERMITTED • SCOPED SESSION',
    pulsePath: [16, 16, 40, 64, 87, 112],
    stopRing: null,
    tone: 'emerald',
  },
  {
    id: 'unpatched',
    label: 'Valid User + Unpatched Host',
    result: '403 DENIED • DEVICE POSTURE FAILED',
    pulsePath: [16, 16, 40, 64, 64, 64],
    stopRing: 'policy',
    tone: 'amber',
  },
  {
    id: 'anomalous',
    label: 'Anomalous Token',
    result: '401 REJECTED • INVALID ASSERTION',
    pulsePath: [16, 16, 40, 40, 40],
    stopRing: 'identity',
    tone: 'red',
  },
]

const RING_LABELS: Record<RingId, string> = {
  untrusted: '01 · UNTRUSTED',
  identity: '02 · IDENTITY',
  policy: '03 · POLICY PDP/PEP',
  core: 'PROTECTED CORE',
}

const TONE_CLASSES: Record<PolicyScenario['tone'], string> = {
  emerald: 'border-emerald-accent/35 bg-emerald-accent/10 text-emerald-text',
  amber:
    'border-amber-400/40 bg-amber-400/10 text-[color:var(--text-amber-alert)]',
  red: 'border-rose-400/40 bg-rose-400/10 text-[color:var(--text-red-alert)]',
}

export function ZeroTrustDiagram() {
  const prefersReducedMotion = useReducedMotion()
  const [activeRingId, setActiveRingId] = useState<RingId>('untrusted')
  const [activeScenarioId, setActiveScenarioId] =
    useState<ScenarioId>('verified')
  const activeRing = RINGS.find((ring) => ring.id === activeRingId)!
  const activeScenario = SCENARIOS.find(
    (scenario) => scenario.id === activeScenarioId,
  )!
  const stopY =
    activeScenario.id === 'unpatched'
      ? 64
      : activeScenario.id === 'anomalous'
        ? 40
        : 112
  const pulseColor =
    activeScenario.tone === 'emerald'
      ? '#34D399'
      : activeScenario.tone === 'amber'
        ? 'var(--accent-amber-alert)'
        : 'var(--accent-red-alert)'

  return (
    <div className="glass-panel-interactive relative overflow-hidden rounded-2xl p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-85"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, var(--glow-mesh-1) 0%, var(--glow-mesh-2) 32%, transparent 72%)',
        }}
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <h2 className="text-[15px] font-semibold leading-snug tracking-tight text-ink-primary sm:text-base">
          Zero-Trust Access Architecture
        </h2>
        <span className="status-pill-emerald shrink-0 rounded-full px-2.5 py-1 font-mono text-[9px] font-semibold tracking-wider text-emerald-text uppercase sm:text-[10px]">
          Verify Every Request
        </span>
      </div>

      <div
        role="group"
        aria-label="Policy evaluation scenarios"
        className="relative z-10 mt-4 grid grid-cols-3 gap-1.5"
      >
        {SCENARIOS.map((scenario) => {
          const isActive = scenario.id === activeScenarioId
          return (
            <button
              key={scenario.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveScenarioId(scenario.id)}
              className={`min-h-10 cursor-pointer rounded-lg border px-1.5 py-1.5 font-mono text-[9px] leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-accent sm:px-2 sm:text-[10px] ${
                isActive
                  ? TONE_CLASSES[scenario.tone]
                  : 'border-border-luminous bg-canvas/30 text-ink-muted hover:border-emerald-accent/35 hover:text-ink-secondary'
              }`}
            >
              {scenario.label}
            </button>
          )
        })}
      </div>

      <svg
        viewBox="0 0 360 224"
        role="group"
        aria-label="Interactive concentric Zero-Trust security rings"
        className="relative z-10 mt-2 h-auto w-full select-none"
      >
        <defs>
          <radialGradient id="zero-trust-core-glow">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.08" />
          </radialGradient>
          <filter
            id="zero-trust-packet-glow"
            x="-200%"
            y="-200%"
            width="500%"
            height="500%"
          >
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d={`M180 12 V${stopY}`}
          fill="none"
          stroke={pulseColor}
          strokeOpacity={activeScenario.id === 'verified' ? 0.26 : 0.34}
          strokeWidth="2"
          strokeDasharray="3 5"
        />

        {RINGS.map((ring, index) => {
          const isActive = ring.id === activeRingId
          const isIntercept = ring.id === activeScenario.stopRing
          const stroke = isIntercept ? pulseColor : '#10B981'
          const labelY = 32 + index * 24
          const radius = ring.radius

          return (
            <g
              key={ring.id}
              role="button"
              tabIndex={0}
              aria-label={`${ring.title}. ${ring.question} Architectural controls: ${ring.controls}`}
              aria-pressed={isActive}
              className="cursor-pointer outline-none"
              onMouseEnter={() => setActiveRingId(ring.id)}
              onFocus={() => setActiveRingId(ring.id)}
              onClick={() => setActiveRingId(ring.id)}
            >
              <circle
                cx="180"
                cy="112"
                r={radius}
                fill={isActive ? 'rgba(16, 185, 129, 0.045)' : 'transparent'}
                stroke={stroke}
                strokeWidth={
                  ring.id === 'core' ? (isActive ? 3 : 1.5) : isActive ? 12 : 8
                }
                strokeOpacity={
                  isIntercept ? 0.95 : isActive ? 0.92 : 0.25
                }
                className="transition-all duration-200"
                pointerEvents="none"
                style={
                  isActive || isIntercept
                    ? {filter: `drop-shadow(0 0 7px ${stroke})`}
                    : undefined
                }
              />
              <circle
                cx="180"
                cy="112"
                r={radius}
                fill="none"
                stroke="transparent"
                strokeWidth={ring.id === 'core' ? 18 : 16}
                pointerEvents="stroke"
              />
              {ring.id === 'core' ? (
                <circle
                  cx="180"
                  cy="112"
                  r="22"
                  fill="url(#zero-trust-core-glow)"
                  stroke={isActive ? '#34D399' : '#10B981'}
                  strokeOpacity={isActive ? 0.8 : 0.45}
                  strokeWidth="1"
                  pointerEvents="none"
                />
              ) : (
                <text
                  x="180"
                  y={labelY}
                  textAnchor="middle"
                  fill="currentColor"
                  fillOpacity={isActive ? 0.95 : 0.52}
                  fontSize="8"
                  fontFamily="ui-monospace, monospace"
                  fontWeight="600"
                  letterSpacing="1"
                  pointerEvents="none"
                  className="text-ink-primary"
                >
                  {RING_LABELS[ring.id]}
                </text>
              )}
            </g>
          )
        })}

        <text
          x="180"
          y="110"
          textAnchor="middle"
          fill="currentColor"
          fontSize="7"
          fontFamily="ui-monospace, monospace"
          fontWeight="700"
          letterSpacing="0.7"
          pointerEvents="none"
          className="text-ink-primary"
        >
          PROTECTED
        </text>
        <text
          x="180"
          y="119"
          textAnchor="middle"
          fill="currentColor"
          fontSize="6"
          fontFamily="ui-monospace, monospace"
          fillOpacity="0.72"
          pointerEvents="none"
          className="text-ink-secondary"
        >
          WORKLOAD &amp; DATA
        </text>

        {prefersReducedMotion ? (
          <circle
            cx="180"
            cy={stopY}
            r="4"
            fill={pulseColor}
            filter="url(#zero-trust-packet-glow)"
          />
        ) : (
          <motion.circle
            key={activeScenario.id}
            cx="180"
            cy={activeScenario.pulsePath[0]}
            r="4"
            fill={pulseColor}
            filter="url(#zero-trust-packet-glow)"
            animate={{cy: activeScenario.pulsePath}}
            transition={{
              duration: activeScenario.id === 'anomalous' ? 1.7 : 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )}
      </svg>

      <div className="relative z-10 mt-1 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[9px] tracking-wide text-ink-muted">
          REQUEST → POLICY → WORKLOAD
        </span>
        <span
          role="status"
          aria-live="polite"
          className={`rounded-full border px-2.5 py-1 font-mono text-[9px] font-semibold tracking-wide sm:text-[10px] ${TONE_CLASSES[activeScenario.tone]}`}
        >
          {activeScenario.tone === 'emerald' ? (
            <ShieldCheck className="mr-1 inline h-3 w-3" />
          ) : activeScenario.tone === 'amber' ? (
            <ShieldAlert className="mr-1 inline h-3 w-3" />
          ) : (
            <ShieldX className="mr-1 inline h-3 w-3" />
          )}
          {activeScenario.result}
        </span>
      </div>

      <div
        aria-live="polite"
        className="relative z-10 mt-3 border-t border-border-luminous pt-3"
      >
        <div className="font-mono text-[9px] font-semibold tracking-[0.12em] text-emerald-text uppercase">
          Architectural Question &amp; Control Readout
        </div>
        <div className="mt-1 flex items-start gap-2">
          <span className="mt-0.5 font-mono text-[10px] font-semibold text-emerald-text">
            {RING_LABELS[activeRing.id]}
          </span>
          <span className="text-[11px] leading-relaxed text-ink-primary sm:text-xs">
            “{activeRing.question}”
          </span>
        </div>
        <p className="mt-2 border-l border-emerald-accent/50 pl-2.5 font-mono text-[10px] leading-relaxed text-ink-secondary sm:text-[11px]">
          {activeRing.controls}
        </p>
      </div>
    </div>
  )
}
