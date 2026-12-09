import {AnimatePresence, motion, useReducedMotion} from 'framer-motion'
import {Mail, Send, X} from 'lucide-react'
import {useEffect, useRef, useState, type FormEvent} from 'react'

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
  contactEmail: string | null
}

interface ContactFields {
  name: string
  email: string
  message: string
  website: string
}

interface Web3FormsResponse {
  success: boolean
  message?: string
}

function isWeb3FormsResponse(value: unknown): value is Web3FormsResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    'success' in value &&
    typeof value.success === 'boolean' &&
    (!('message' in value) || typeof value.message === 'string')
  )
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function cleanField(value: string) {
  return [...value]
    .filter((character) => {
      const code = character.charCodeAt(0)
      return (
        (code >= 32 && code !== 127) ||
        code === 9 ||
        code === 10 ||
        code === 13
      )
    })
    .join('')
    .trim()
}

export function ContactModal({
  isOpen,
  onClose,
  contactEmail,
}: ContactModalProps) {
  const prefersReducedMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const [fields, setFields] = useState<ContactFields>({
    name: '',
    email: '',
    message: '',
    website: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle',
  )
  const [formError, setFormError] = useState('')

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ?? ''
  const formConfigured = Boolean(accessKey)

  useEffect(() => {
    if (!isOpen) return

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null)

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
  }, [isOpen, onClose])

  const updateField = (field: keyof ContactFields, value: string) => {
    setFields((current) => ({...current, [field]: value}))
    setFormError('')
    if (status === 'error' || status === 'success') setStatus('idle')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'submitting') return

    const name = cleanField(fields.name)
    const email = cleanField(fields.email)
    const message = cleanField(fields.message)

    if (fields.website.trim()) {
      setStatus('error')
      setFormError('Unable to verify this submission. Please try again.')
      return
    }
    if (name.length < 2 || name.length > 80) {
      setStatus('error')
      setFormError('Enter a name between 2 and 80 characters.')
      return
    }
    if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
      setStatus('error')
      setFormError('Enter a valid email address.')
      return
    }
    if (message.length < 10 || message.length > 2000) {
      setStatus('error')
      setFormError('Your message must be between 10 and 2,000 characters.')
      return
    }
    if (!formConfigured) {
      setStatus('error')
      setFormError('The contact form is not configured yet.')
      return
    }
    setStatus('submitting')
    setFormError('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          message,
          botcheck: fields.website,
        }),
      })

      const result: unknown = await response.json()
      if (!isWeb3FormsResponse(result)) {
        throw new Error('The form service returned an unexpected response.')
      }
      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'The form service could not accept your message.',
        )
      }

      setStatus('success')
      setFields({name: '', email: '', message: '', website: ''})
    } catch (error: unknown) {
      setStatus('error')
      setFormError(
        error instanceof Error
          ? error.message
          : 'Your message could not be sent. Please try again.',
      )
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
          {...(prefersReducedMotion
            ? {}
            : {
                initial: {opacity: 0},
                animate: {opacity: 1},
                exit: {opacity: 0},
                transition: {duration: 0.18},
              })}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className="glass-panel relative w-full max-w-lg rounded-2xl p-6 sm:p-8"
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: {y: 12, scale: 0.98},
                  animate: {y: 0, scale: 1},
                  exit: {y: 8, scale: 0.98},
                  transition: {duration: 0.2},
                })}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-emerald-text uppercase">
                  Get in touch
                </span>
                <h2
                  id="contact-modal-title"
                  className="mt-1 text-2xl font-bold tracking-tight text-ink-primary"
                >
                  Let’s talk
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Have a project, opportunity, or question? Send me a note.
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close contact form"
                className="glass-pill inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-secondary hover:text-ink-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {formConfigured ? (
              <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
                <div className="absolute -left-[10000px]" aria-hidden="true">
                  <label>
                    Leave this field empty
                    <input
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={fields.website}
                      onChange={(event) =>
                        updateField('website', event.currentTarget.value)
                      }
                    />
                  </label>
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-ink-secondary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={80}
                    required
                    value={fields.name}
                    onChange={(event) =>
                      updateField('name', event.currentTarget.value)
                    }
                    className="w-full rounded-xl border border-border-luminous bg-canvas/60 px-3.5 py-2.5 text-sm text-ink-primary outline-none transition focus:border-emerald-accent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-ink-secondary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    value={fields.email}
                    onChange={(event) =>
                      updateField('email', event.currentTarget.value)
                    }
                    className="w-full rounded-xl border border-border-luminous bg-canvas/60 px-3.5 py-2.5 text-sm text-ink-primary outline-none transition focus:border-emerald-accent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-ink-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    minLength={10}
                    maxLength={2000}
                    required
                    value={fields.message}
                    onChange={(event) =>
                      updateField('message', event.currentTarget.value)
                    }
                    className="w-full resize-y rounded-xl border border-border-luminous bg-canvas/60 px-3.5 py-2.5 text-sm text-ink-primary outline-none transition focus:border-emerald-accent"
                  />
                </div>

                {formError && (
                  <p className="text-sm text-red-400" role="alert">
                    {formError}
                  </p>
                )}
                {status === 'success' && (
                  <p className="text-sm text-emerald-text" role="status">
                    Message sent. Thanks for getting in touch.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-primary-emerald inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm disabled:cursor-wait disabled:opacity-70"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send message'}
                  <Send className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <div className="mt-6 rounded-xl border border-border-luminous bg-canvas/40 p-4">
                <p className="text-sm leading-relaxed text-ink-secondary">
                  The secure contact form is not configured yet. Add the Web3Forms
                  access key and Turnstile site key to the web app environment.
                </p>
                {contactEmail && (
                  <a
                    href={`mailto:${contactEmail}`}
                    className="glass-pill mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-ink-primary"
                  >
                    <Mail className="h-4 w-4 text-emerald-text" />
                    Email me instead
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
