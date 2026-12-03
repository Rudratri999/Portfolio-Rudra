
import { useState } from 'react'
import Endpoint from './Endpoint'
import { contact, socials, profile } from '../data/portfolio'

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-get hover:text-get-text"
      aria-label={`Copy ${value}`}
    >
      {copied ? 'Copied!' : 'Copy'}
      <svg
        className="h-3.5 w-3.5"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        {copied ? (
          <path d="m3 8 3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <>
            <rect x="5" y="5" width="8" height="9" rx="1.5" />
            <path d="M10 5V3.5A1.5 1.5 0 0 0 8.5 2h-5A1.5 1.5 0 0 0 2 3.5v7A1.5 1.5 0 0 0 3.5 12H5" />
          </>
        )}
      </svg>
    </button>
  )
}

function ContactRow({ label, value, href, copyable = false }) {
  return (
    <div className="flex flex-col gap-3 border-b border-line py-5 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
          {label}
        </span>

        {href ? (
          <a
            href={href}
            className="mt-2 block break-all text-sm font-medium text-ink transition-colors hover:text-get-text sm:text-base"
          >
            {value}
          </a>
        ) : (
          <p className="mt-2 break-all text-sm font-medium text-ink sm:text-base">
            {value}
          </p>
        )}
      </div>

      {copyable && <CopyButton value={value} />}
    </div>
  )
}

export default function Contact() {
  return (
    <Endpoint
      id="contact"
      method="POST"
      path="/contact"
      title="Get in touch"
      description="Have an opportunity, a project idea, or simply want to connect? I'd be happy to hear from you."
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
        {/* Contact information */}
        <div className="rounded-xl border border-line bg-surface px-5 sm:px-7">
          <ContactRow
            label="Email"
            value={contact.email}
            href={`mailto:${contact.email}`}
            copyable
          />

          <ContactRow
            label="Phone"
            value={contact.phone}
            href={contact.phoneHref}
            copyable
          />

          <ContactRow
            label="Location"
            value={profile.location}
          />

          <div className="border-t border-line py-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              Find me online
            </span>

            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-get hover:text-get-text"
                >
                  {social.label}
                  <svg
                    className="h-3 w-3"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M6 3h7v7M13 3 5 11" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Closing message */}
        <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-get/20 bg-get/[0.045] p-6 sm:p-8">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-get/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-get-text">
              Open a conversation
            </span>

            <h3 className="mt-5 max-w-xs text-3xl font-semibold leading-tight tracking-[-0.05em] text-ink sm:text-4xl">
              Let's build something meaningful.
            </h3>

            <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
              I'm interested in connecting with teams and people working on thoughtful software products.
            </p>
          </div>

          <a
            href={`mailto:${contact.email}`}
            className="relative mt-8 inline-flex w-fit items-center gap-3 rounded-lg bg-get px-5 py-3 text-sm font-semibold text-paper transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_var(--color-glow)]"
          >
            Send me an email
            <svg
              className="h-4 w-4"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M3 8h10M8 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </Endpoint>
  )
}
