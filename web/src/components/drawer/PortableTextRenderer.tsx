import {PortableText, type PortableTextComponents} from '@portabletext/react'
import {Check, Copy} from 'lucide-react'
import {Fragment, useState} from 'react'
import type {PROJECT_BY_SLUG_QUERYResult} from '../../lib/sanity.types'

type WriteupValue = NonNullable<
  NonNullable<PROJECT_BY_SLUG_QUERYResult>['writeup']
>

interface CodeBlockValue {
  _type: 'code'
  language?: string
  filename?: string
  code?: string
  highlightedLines?: Array<number>
}

interface ImageBlockValue {
  _type: 'image'
  url?: string | null
  alt?: string
  caption?: string
}

const SAFE_URL_PROTOCOLS = new Set(['http:', 'https:', 'mailto:'])

function sanitizeExternalHref(rawHref: unknown): string | null {
  if (typeof rawHref !== 'string') return null
  const trimmed = rawHref.trim()
  if (!trimmed) return null

  try {
    const parsed = new URL(trimmed, 'https://sec-lab.invalid')
    if (trimmed.startsWith('/')) {
      return trimmed
    }
    return SAFE_URL_PROTOCOLS.has(parsed.protocol) ? trimmed : null
  } catch {
    return null
  }
}

const TOKEN_PATTERN =
  /(#.*$|\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:def|return|for|in|if|else|elif|import|from|as|func|package|type|struct|const|let|var|async|await|try|except|and|or|not|true|false|nil|None|True|False)\b|\b\d+\b)/

function highlightLineTokens(line: string) {
  const parts = line.split(TOKEN_PATTERN)

  return parts.map((part, index) => {
    if (!part) return null

    if (part.startsWith('#') || part.startsWith('//')) {
      return (
        <span key={index} className="text-ink-muted italic">
          {part}
        </span>
      )
    }

    if (
      (part.startsWith('"') && part.endsWith('"')) ||
      (part.startsWith("'") && part.endsWith("'")) ||
      (part.startsWith('`') && part.endsWith('`'))
    ) {
      return (
        <span key={index} className="text-emerald-text">
          {part}
        </span>
      )
    }

    if (
      /^(def|return|for|in|if|else|elif|import|from|as|func|package|type|struct|const|let|var|async|await|try|except|and|or|not|true|false|nil|None|True|False)$/.test(
        part,
      )
    ) {
      return (
        <span key={index} className="font-semibold text-sky-400">
          {part}
        </span>
      )
    }

    if (/^\d+$/.test(part)) {
      return (
        <span key={index} className="text-amber-400">
          {part}
        </span>
      )
    }

    return <Fragment key={index}>{part}</Fragment>
  })
}

function CodeBlock({value}: {value: CodeBlockValue}) {
  const [copied, setCopied] = useState(false)
  const code = value.code ?? ''
  const lines = code.split('\n')
  const highlightedSet = new Set(value.highlightedLines ?? [])

  const handleCopy = async () => {
    if (!code) return
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  }

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border-luminous bg-canvas/70">
      <div className="flex items-center justify-between border-b border-border-luminous px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-medium text-ink-secondary">
            {value.filename || value.language || 'snippet'}
          </span>
          {value.filename && value.language && (
            <span className="rounded-full border border-border-luminous px-2 py-0.5 font-mono text-[10px] text-ink-muted uppercase">
              {value.language}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border-luminous px-2.5 py-1 font-mono text-[10px] text-ink-secondary transition-colors hover:text-ink-primary"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-text" />
              <span className="text-emerald-text">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink-primary">
        <code>
          {lines.map((line, idx) => {
            const lineNumber = idx + 1
            const isHighlighted = highlightedSet.has(lineNumber)
            return (
              <div
                key={lineNumber}
                className={
                  isHighlighted
                    ? '-mx-4 border-l-2 border-emerald-accent bg-emerald-accent/10 px-4'
                    : undefined
                }
              >
                <span className="mr-4 inline-block w-5 select-none text-right text-ink-muted">
                  {lineNumber}
                </span>
                {highlightLineTokens(line)}
              </div>
            )
          })}
        </code>
      </pre>
    </div>
  )
}

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({children}) => (
      <p className="my-3 text-sm leading-relaxed text-ink-secondary">
        {children}
      </p>
    ),
    h1: ({children}) => (
      <h2 className="mt-6 mb-2 text-lg font-bold tracking-tight text-ink-primary">
        {children}
      </h2>
    ),
    h2: ({children}) => (
      <h3 className="mt-6 mb-2 text-base font-bold tracking-tight text-ink-primary">
        {children}
      </h3>
    ),
    h3: ({children}) => (
      <h4 className="mt-4 mb-1.5 text-sm font-bold tracking-tight text-ink-primary">
        {children}
      </h4>
    ),
    blockquote: ({children}) => (
      <blockquote className="my-4 border-l-2 border-emerald-accent pl-4 text-sm italic text-ink-secondary">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({children}) => (
      <ul className="my-3 list-disc space-y-1.5 pl-5 text-sm text-ink-secondary">
        {children}
      </ul>
    ),
    number: ({children}) => (
      <ol className="my-3 list-decimal space-y-1.5 pl-5 text-sm text-ink-secondary">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({children}) => (
      <strong className="font-semibold text-ink-primary">{children}</strong>
    ),
    em: ({children}) => <em className="italic">{children}</em>,
    code: ({children}) => (
      <code className="rounded border border-border-luminous bg-canvas/60 px-1.5 py-0.5 font-mono text-xs text-emerald-text">
        {children}
      </code>
    ),
    link: ({children, value}) => {
      const safeHref = sanitizeExternalHref(value?.href)
      if (!safeHref) {
        return <span>{children}</span>
      }
      return (
        <a
          href={safeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-emerald-text underline decoration-emerald-accent/40 underline-offset-4 hover:decoration-emerald-accent"
        >
          {children}
        </a>
      )
    },
  },
  types: {
    code: ({value}) => <CodeBlock value={value as CodeBlockValue} />,
    image: ({value}) => {
      const img = value as ImageBlockValue
      if (!img.url) return null
      return (
        <figure className="my-5 overflow-hidden rounded-2xl border border-border-luminous bg-canvas/40">
          <img
            src={img.url}
            alt={img.alt || 'Technical diagram'}
            loading="lazy"
            className="h-auto w-full object-cover"
          />
          {img.caption && (
            <figcaption className="border-t border-border-luminous px-4 py-2 font-mono text-[11px] text-ink-muted">
              {img.caption}
            </figcaption>
          )}
        </figure>
      )
    },
  },
}

interface PortableTextRendererProps {
  value: WriteupValue
}

export function PortableTextRenderer({value}: PortableTextRendererProps) {
  return <PortableText value={value} components={portableTextComponents} />
}
