
import { useRef, useState } from 'react'
import JsonView from './JsonView'
import {
  profile,
  contact,
  socials,
  experience,
  projects,
  skills,
} from '../data/portfolio'

// Mock API endpoints generated from actual portfolio data.
const endpoints = [
  {
    path: '/about',
    data: {
      name: profile.name,
      role: profile.role,
      location: profile.location,
      stack: skills[0].items.concat(skills[1].items),
      languages: profile.languages,
    },
  },
  {
    path: '/experience',
    data: experience.map((job) => ({
      company: job.company,
      title: job.title,
      period: job.period,
    })),
  },
  {
    path: '/projects',
    data: projects.map((project) => ({
      name: project.name,
      summary: project.summary,
      stack: project.stack.slice(0, 5),
    })),
  },
]

function size(data) {
  const bytes = new TextEncoder().encode(JSON.stringify(data)).length
  return bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`
}

function ApiExplorer() {
  const [active, setActive] = useState(0)
  const [firstLoad, setFirstLoad] = useState(true)
  const tabs = useRef([])
  const current = endpoints[active]

  function select(index) {
    setFirstLoad(false)
    setActive(index)
    tabs.current[index]?.focus()
  }

  function onKeyDown(event) {
    const count = endpoints.length

    if (event.key === 'ArrowRight') {
      select((active + 1) % count)
    } else if (event.key === 'ArrowLeft') {
      select((active - 1 + count) % count)
    } else if (event.key === 'Home') {
      select(0)
    } else if (event.key === 'End') {
      select(count - 1)
    } else {
      return
    }

    event.preventDefault()
  }

  return (
    <div
      className="arrive overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_100px_-45px_var(--color-glow)]"
      style={{ animationDelay: '200ms' }}
    >
      {/* Window header */}
      <div className="flex items-center justify-between border-b border-line px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-plum" />
          <span className="h-2.5 w-2.5 rounded-full bg-num" />
          <span className="h-2.5 w-2.5 rounded-full bg-post" />
        </div>

        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          Portfolio API
        </span>

        <span className="font-mono text-[10px] text-muted">
          v1.0
        </span>
      </div>

      {/* Request bar */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-4 sm:px-5">
        <span className="rounded-md border border-get/30 bg-tint px-2.5 py-1 font-mono text-[11px] font-medium text-get-text">
          GET
        </span>

        <code className="min-w-0 flex-1 truncate font-mono text-sm text-ink">
          api.rudra.dev{current.path}
          <span
            className="caret ml-1 inline-block h-4 w-[2px] translate-y-[3px] bg-get"
            aria-hidden="true"
          />
        </code>

        <span className="hidden font-mono text-[10px] text-muted sm:block">
          HTTPS
        </span>
      </div>

      {/* Endpoint tabs */}
      <div
        role="tablist"
        aria-label="Sample API endpoints"
        className="flex gap-1 overflow-x-auto border-b border-line bg-sunken px-3 pt-2 sm:px-4"
      >
        {endpoints.map((endpoint, index) => {
          const isActive = active === index

          return (
            <button
              key={endpoint.path}
              ref={(element) => {
                tabs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`tab-${index}`}
              aria-selected={isActive}
              aria-controls="api-response"
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={onKeyDown}
              className={`relative -mb-px whitespace-nowrap border-b-2 px-4 py-3 font-mono text-xs transition-colors ${
                isActive
                  ? 'border-get bg-surface text-get-text'
                  : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {endpoint.path}
            </button>
          )
        })}
      </div>

      {/* Response metadata */}
      <div
        id="api-response"
        role="tabpanel"
        aria-labelledby={`tab-${active}`}
        tabIndex={0}
        className="outline-none"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/60 px-4 py-4 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-post opacity-40 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-post" />
            </span>

            <span className="font-mono text-xs font-medium text-post-text">
              200 OK
            </span>
          </div>

          <div className="flex flex-wrap gap-4 font-mono text-[10px] text-muted sm:text-xs">
            <span>application/json</span>
            <span>{size(current.data)}</span>
          </div>
        </div>

        {/* JSON response */}
        <div
          key={active}
          className="max-h-[22rem] overflow-auto px-2 py-5 sm:px-4"
        >
          <JsonView data={current.data} delay={firstLoad ? 450 : 0} />
        </div>
      </div>

      {/* Window footer */}
      <div className="flex items-center justify-between gap-3 border-t border-line bg-sunken px-4 py-3 sm:px-5">
        <span className="font-mono text-[10px] text-muted">
          RESPONSE BODY
        </span>

        <span className="font-mono text-[10px] text-get-text">
          {`{ }`} JSON
        </span>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="hero-grid pb-16 pt-16 sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28"
    >
      {/* Intro label */}
      <div className="arrive flex items-center gap-3">
        <span className="h-px w-8 bg-get" />

        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-get-text">
          Introduction
        </span>
      </div>

      {/* Main heading */}
      <h1
        id="about-title"
        className="arrive mt-7 max-w-5xl text-[clamp(3.5rem,9vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.075em]"
        style={{ animationDelay: '80ms' }}
      >
        <span className="block text-ink">
          Trivedi
        </span>

        <span className="mt-2 block text-get-text">
          Rudra<span className="text-muted">.</span>
        </span>
      </h1>

      {/* Role */}
      <div
        className="arrive mt-8 flex flex-wrap items-center gap-x-4 gap-y-2"
        style={{ animationDelay: '140ms' }}
      >
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted sm:text-sm">
          {profile.role}
        </span>

        <span className="h-1 w-1 rounded-full bg-get" />

        <span className="text-sm text-muted">
          {profile.location}
        </span>
      </div>

      {/* Introduction */}
      <p
        className="arrive mt-7 max-w-[55ch] text-base leading-[1.9] text-muted sm:text-lg"
        style={{ animationDelay: '180ms' }}
      >
        {profile.intro}
      </p>

      {/* Actions */}
      <div
        className="arrive mt-9 flex flex-wrap items-center gap-3"
        style={{ animationDelay: '230ms' }}
      >
        {profile.resumeFile && (
          <a
            href={profile.resumeFile}
            download
            className="inline-flex items-center gap-2.5 rounded-lg bg-get px-4 py-3 text-sm font-semibold text-paper transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-10px_var(--color-glow)]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M11.5 2.5h-6A1.5 1.5 0 0 0 4 4v12a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 16 16V7l-4.5-4.5Z" strokeLinejoin="round" />
              <path d="M11.5 2.5V7H16M10 9.5v5m-2-2 2 2 2-2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Resume
          </a>
        )}

        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-3 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-get/50 hover:bg-tint/60 hover:text-get-text"
          >
            {social.label === 'LinkedIn' ? (
              <svg
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M5.2 7.2a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4ZM3.9 9h2.6v8H3.9zM9 9h2.5v1.1c.5-.8 1.3-1.3 2.4-1.3 2.4 0 2.9 1.5 2.9 3.5V17h-2.6v-4.1c0-1-.1-1.8-1.3-1.8s-1.5.9-1.5 1.8V17H9z" />
              </svg>
            ) : (
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.53 1.8 2.9 1.27.1-.73.39-1.23.7-1.52-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.7 10.7 0 0 1 5.57 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.3-2.62 5.24-5.11 5.52.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
            )}
            {social.label}
          </a>
        ))}

        <a
          href="#projects"
          className="group inline-flex items-center gap-2 rounded-lg border border-line px-4 py-3 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-get/50 hover:bg-tint/60 hover:text-get-text"
        >
          Explore my work
          <svg
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path
              d="M2 8h11M9 4l4 4-4 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <a
          href={`mailto:${contact.email}`}
          className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-3 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-get/50 hover:bg-tint/60 hover:text-get-text"
        >
          Get in touch
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      {/* Profile facts */}
      <dl
        className="arrive mt-14 grid gap-7 border-y border-line py-7 sm:grid-cols-3 sm:gap-5"
        style={{ animationDelay: '330ms' }}
      >
        {profile.facts.map((fact, index) => (
          <div key={fact.label} className="relative">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              0{index + 1} / {fact.label}
            </dt>

            <dd className="mt-3 max-w-[24ch] text-sm font-medium leading-relaxed text-ink sm:text-base">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* API explorer */}
      <div className="mt-20 sm:mt-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-get-text">
              Under the hood
            </span>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              A developer's introduction.
            </h2>
          </div>

          <span className="font-mono text-[10px] text-muted">
            INTERACTIVE PREVIEW
          </span>
        </div>

        <ApiExplorer />

        <p className="mt-4 text-xs leading-relaxed text-muted">
          Explore the endpoints to preview my profile, experience and projects
          as structured API responses.
        </p>
      </div>
    </section>
  )
}
