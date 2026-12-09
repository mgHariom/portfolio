import {ArrowLeft, ArrowRight, Lock, ShieldCheck} from 'lucide-react'
import {useState} from 'react'

interface TlsStep {
  index: string
  title: string
  direction: 'Client → Server' | 'Server → Client' | 'Client ↔ Server'
  encryptionState: string
  summary: string
  frames: Array<{field: string; value: string}>
}

const TLS_STEPS: readonly TlsStep[] = [
  {
    index: '01',
    title: 'ClientHello + X25519 KeyShare',
    direction: 'Client → Server',
    encryptionState: 'Cleartext Handshake Flight',
    summary:
      'The client advertises TLS 1.3 cipher suites and proactively sends an ephemeral X25519 public key share so key agreement completes in a single round-trip.',
    frames: [
      {field: 'supported_versions', value: 'TLS 1.3 (0x0304)'},
      {field: 'cipher_suites', value: 'TLS_AES_256_GCM_SHA384, CHACHA20_POLY1305'},
      {field: 'key_share (x25519)', value: '0x9f4a...82c1 (32-byte ephemeral pubkey)'},
      {field: 'server_name (SNI)', value: 'sec-lab.example'},
    ],
  },
  {
    index: '02',
    title: 'ServerHello & Handshake Key Derivation',
    direction: 'Server → Client',
    encryptionState: 'Deriving handshake_traffic_secret',
    summary:
      'The server selects TLS_AES_256_GCM_SHA384, returns its ephemeral X25519 share, and both peers compute the shared ECDHE secret via HKDF-Extract.',
    frames: [
      {field: 'selected_version', value: 'TLS 1.3 (0x0304)'},
      {field: 'cipher_suite', value: 'TLS_AES_256_GCM_SHA384'},
      {field: 'key_share (x25519)', value: '0x3b7e...19a4 (server ephemeral pubkey)'},
      {field: 'key_schedule', value: 'HKDF(shared_secret) -> handshake_secret'},
    ],
  },
  {
    index: '03',
    title: 'Encrypted Certificate & Verify',
    direction: 'Server → Client',
    encryptionState: 'AEAD Encrypted (Handshake Keys)',
    summary:
      'Unlike TLS 1.2, certificates are encrypted on the wire. The server signs the full handshake transcript hash and proves integrity with Finished.',
    frames: [
      {field: 'EncryptedExtensions', value: 'ALPN: h2'},
      {field: 'Certificate', value: 'ECDSA P-256 Leaf -> Intermediate CA'},
      {field: 'CertificateVerify', value: 'ECDSA-P256-SHA256(TranscriptHash)'},
      {field: 'Finished', value: 'HMAC-SHA384 verify_data'},
    ],
  },
  {
    index: '04',
    title: 'Client Finished & 1-RTT App Data',
    direction: 'Client ↔ Server',
    encryptionState: 'Forward-Secret 1-RTT Tunnel',
    summary:
      'The client validates the certificate chain, sends its Finished MAC, and switches to application_traffic_secret_0 for encrypted HTTP/2 traffic.',
    frames: [
      {field: 'Client Finished', value: 'HMAC-SHA384(client_handshake_hash)'},
      {field: 'key_schedule', value: 'HKDF -> master_secret -> app_traffic_0'},
      {field: 'record_protection', value: 'AES-256-GCM (96-bit per-record nonce)'},
      {field: 'forward_secrecy', value: 'Ephemeral keys zeroed after rotation'},
    ],
  },
]

export function TlsInteractivePrimer() {
  const [stepIndex, setStepIndex] = useState(0)
  const step = TLS_STEPS[stepIndex]

  return (
    <section
      aria-label="Interactive TLS 1.3 Handshake Walkthrough"
      className="glass-panel rounded-2xl p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-emerald-text" />
          <h3 className="text-sm font-bold tracking-tight text-ink-primary">
            Interactive TLS 1.3 Handshake
          </h3>
        </div>
        <span className="status-pill-emerald rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-text uppercase">
          Step {step.index} / 04
        </span>
      </div>

      {/* Stepper selector pills */}
      <div
        role="tablist"
        aria-label="TLS 1.3 handshake stages"
        className="mt-4 grid grid-cols-4 gap-2"
      >
        {TLS_STEPS.map((item, idx) => {
          const active = idx === stepIndex
          return (
            <button
              key={item.index}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStepIndex(idx)}
              className={`cursor-pointer rounded-xl border px-2.5 py-2 text-left transition-colors ${
                active
                  ? 'border-emerald-accent/50 bg-emerald-accent/15 text-ink-primary'
                  : 'border-border-luminous bg-canvas/30 text-ink-muted hover:text-ink-secondary'
              }`}
            >
              <div className="font-mono text-[10px] font-semibold">
                {item.index}
              </div>
              <div className="mt-0.5 truncate text-[11px] font-medium">
                {item.title.split(' ')[0]}
              </div>
            </button>
          )
        })}
      </div>

      {/* Active step inspector */}
      <div className="mt-4 rounded-xl border border-border-luminous bg-canvas/45 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-ink-primary">
            {step.direction}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-text">
            <ShieldCheck className="h-3.5 w-3.5" />
            {step.encryptionState}
          </span>
        </div>

        <h4 className="mt-2 text-sm font-bold text-ink-primary">
          {step.title}
        </h4>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
          {step.summary}
        </p>

        <dl className="mt-3 space-y-1.5 border-t border-border-luminous pt-3">
          {step.frames.map((frame) => (
            <div
              key={frame.field}
              className="flex flex-col justify-between gap-1 font-mono text-[11px] sm:flex-row sm:items-center"
            >
              <dt className="text-ink-muted">{frame.field}</dt>
              <dd className="text-ink-primary">{frame.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Prev / Next Controls */}
      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
          disabled={stepIndex === 0}
          className="glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-ink-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Previous</span>
        </button>

        <button
          type="button"
          onClick={() =>
            setStepIndex((prev) => Math.min(TLS_STEPS.length - 1, prev + 1))
          }
          disabled={stepIndex === TLS_STEPS.length - 1}
          className="glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-ink-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>Next</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  )
}
