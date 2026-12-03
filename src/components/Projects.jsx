
import { useState } from 'react'
import Endpoint from './Endpoint'
import Tags from './Tags'
import MethodBadge from './MethodBadge'
import { projects } from '../data/portfolio'

function StackDiagram({ layers }) {
  return (
    <div className="rounded-xl border border-line bg-sunken p-5">
      <div className="mb-5 flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Architecture
        </h4>
        <span className="font-mono text-[10px] text-get-text">SYSTEM DESIGN</span>
      </div>

      <ol className="relative space-y-5">
        {layers.map((layer, index) => (
          <li key={layer.name} className="relative flex gap-3">
            {index !== layers.length - 1 && (
              <span
                className="absolute left-[6px] top-5 h-[calc(100%+8px)] w-px bg-line"
                aria-hidden="true"
              />
            )}

            <span
              className="relative z-10 mt-1 h-[13px] w-[13px] shrink-0 rounded-full border-2 border-get bg-surface"
              aria-hidden="true"
            />

            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11px] uppercase tracking-wider text-get-text">
                {layer.name}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line bg-surface px-2 py-1 text-[11px] text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function ProjectCard({ p, index }) {
  const [open, setOpen] = useState(true)
  const bodyId = `${p.path.replaceAll('/', '-')}-body`

  return (
    <article className="group overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:border-get/50">
      {/* Project endpoint header */}
      <h3>
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls={bodyId}
          className="flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-tint/40 sm:px-6"
        >
          <span className="font-mono text-xs text-muted/60">
            0{index + 1}
          </span>

          <MethodBadge method="GET" size="sm" />

          <code className="min-w-0 truncate font-mono text-xs text-ink sm:text-sm">
            {p.path}
          </code>

          <span className="ml-auto hidden truncate text-xs text-muted md:block">
            {p.summary}
          </span>

          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-all duration-200 group-hover:border-get/50 group-hover:text-get-text ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>

          <span className="sr-only">
            {open ? 'Collapse' : 'Expand'} {p.name}
          </span>
        </button>
      </h3>

      {/* Expandable content */}
      <div
        id={bodyId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="border-t border-line px-5 py-7 sm:px-6 sm:py-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
              {/* Main project information */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h4 className="text-2xl font-semibold tracking-[-0.04em] text-ink sm:text-3xl">
                    {p.name}
                    <span className="text-get-text">.</span>
                  </h4>
                  <span className="rounded-md border border-get/20 bg-get/5 px-2 py-1 font-mono text-[10px] text-get-text">
                    FULL STACK
                  </span>
                </div>

                <p className="mt-4 max-w-[65ch] text-sm leading-7 text-muted">
                  {p.description}
                </p>

                {/* Features */}
                <div className="mt-8">
                  <h5 className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Key capabilities
                  </h5>

                  <ul className="grid gap-3 sm:grid-cols-2">
                    {p.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-ink/90"
                      >
                        <span
                          className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-get/10 font-mono text-[10px] text-get-text"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                        <span className="leading-6">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technology stack */}
                <div className="mt-8 border-t border-line pt-6">
                  <h5 className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Technology stack
                  </h5>
                  <Tags items={p.stack} />
                </div>

                {/* Optional project links */}
                {p.links?.length > 0 && (
                  <div className="mt-7 flex flex-wrap gap-3">
                    {p.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-get hover:text-get-text"
                      >
                        {link.label}
                        <svg
                          className="h-3.5 w-3.5"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          aria-hidden="true"
                        >
                          <path d="M6 3h7v7M13 3L5 11" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Architecture */}
              {p.layers?.length > 0 && (
                <div className="lg:pt-1">
                  <StackDiagram layers={p.layers} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Endpoint
      id="projects"
      method="GET"
      path="/projects"
      title="Projects"
      description="Full-stack applications built with FastAPI and PostgreSQL, from authentication to caching and real-time updates."
    >
      <div className="space-y-5">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            p={project}
            index={index}
          />
        ))}
      </div>
    </Endpoint>
  )
}
