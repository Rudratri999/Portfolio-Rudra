
import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import Endpoint from './Endpoint'
import Reveal from './Reveal'
import Tags from './Tags'
import MethodBadge from './MethodBadge'
import usePrefersReducedMotion from './usePrefersReducedMotion'
import { projects } from '../data/portfolio'

function LayerIcon({ type }) {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === 'frontend' && (
        <>
          <rect x="2.75" y="3.5" width="14.5" height="13" rx="2" />
          <path d="M2.75 7h14.5M6 5.25h.01M8.5 5.25h.01" />
        </>
      )}
      {type === 'backend' && (
        <>
          <rect x="3" y="3" width="14" height="5" rx="1.5" />
          <rect x="3" y="12" width="14" height="5" rx="1.5" />
          <path d="M6 5.5h.01M6 14.5h.01M9 5.5h5M9 14.5h5" />
        </>
      )}
      {type === 'database' && (
        <>
          <ellipse cx="10" cy="4.5" rx="6.5" ry="2.25" />
          <path d="M3.5 4.5v11c0 1.25 2.9 2.25 6.5 2.25s6.5-1 6.5-2.25v-11M3.5 10c0 1.25 2.9 2.25 6.5 2.25s6.5-1 6.5-2.25" />
        </>
      )}
      {type === 'infrastructure' && (
        <>
          <path d="M3 6.5 10 3l7 3.5-7 3.5-7-3.5Z" />
          <path d="M3 10l7 3.5 7-3.5M3 13.5 10 17l7-3.5" />
        </>
      )}
    </svg>
  )
}

function StackDiagram({ layers, projectName }) {
  const [activeLayer, setActiveLayer] = useState(null)
  const shouldReduceMotion = usePrefersReducedMotion()

  if (layers.some((layer) => layer.connectionToNext)) {
    const titleId = `architecture-${projectName.toLowerCase().replaceAll(' ', '-')}-title`

    return (
      <section
        aria-labelledby={titleId}
        className="overflow-hidden rounded-xl border border-line bg-sunken"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
          <h4
            id={titleId}
            className="text-xs font-semibold uppercase tracking-[0.14em] text-muted"
          >
            System architecture
          </h4>
          <span className="font-mono text-[10px] text-get-text">
            {projectName.toUpperCase()}
          </span>
        </div>

        <ol
          aria-label={`${projectName} architecture layers`}
          className="px-3 py-3 sm:px-4"
        >
          {layers.map((layer, index) => (
            <motion.li
              key={layer.name}
              className="architecture-layer"
              style={{ '--layer-index': index }}
              data-highlighted={activeLayer === index || undefined}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 7 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.4,
                delay: shouldReduceMotion ? 0 : index * 0.065,
              }}
            >
              <article
                tabIndex={0}
                onPointerEnter={() => setActiveLayer(index)}
                onPointerLeave={() => setActiveLayer(null)}
                onFocus={() => setActiveLayer(index)}
                onBlur={() => setActiveLayer(null)}
                className={`architecture-node rounded-xl border p-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-get/40 hover:shadow-lg hover:shadow-get/5 ${
                  layer.type === 'backend'
                    ? 'border-get/40 bg-get/5'
                    : 'border-line bg-surface'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      layer.type === 'database'
                        ? 'bg-post/10 text-post-text'
                        : layer.type === 'infrastructure'
                          ? 'bg-plum/10 text-plum-text'
                          : 'bg-get/10 text-get-text'
                    }`}
                  >
                    <LayerIcon type={layer.type} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
                      0{index + 1} / {layer.name}
                    </p>
                    <h5
                      className={`mt-0.5 text-xs font-semibold ${
                        layer.type === 'backend' ? 'text-get-text' : 'text-ink'
                      }`}
                    >
                      {layer.title}
                    </h5>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {layer.items.map((item, itemIndex) => (
                    <span
                      key={item}
                      className={`rounded-md border px-2 py-1 text-[11px] leading-4 ${
                        layer.type === 'backend' && itemIndex === 0
                          ? 'border-get/30 bg-get/10 font-semibold text-get-text'
                          : 'border-line bg-sunken text-muted'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>

              {layer.connectionToNext && (
                <div
                  className="architecture-connector flex min-h-12 flex-col items-center justify-center py-1"
                  data-highlighted={activeLayer === index || activeLayer === index + 1 || undefined}
                >
                  <span className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[9px] leading-4 text-muted">
                    {layer.connectionToNext}
                  </span>
                  <svg
                    className="mt-1 h-3.5 w-3.5 text-get-text"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path className="architecture-arrow" d="M8 2v11m-4-4 4 4 4-4" />
                  </svg>
                </div>
              )}
            </motion.li>
          ))}
        </ol>
      </section>
    )
  }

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
          <motion.li
            key={layer.name}
            className="architecture-layer relative flex gap-3"
            style={{ '--layer-index': index }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 7 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.4,
              delay: shouldReduceMotion ? 0 : index * 0.065,
            }}
          >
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
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

function ProjectCard({ p, index }) {
  const [open, setOpen] = useState(true)
  const cardRef = useRef(null)
  const pointerBounds = useRef(null)
  const bodyId = `${p.path.replaceAll('/', '-')}-body`

  function onPointerEnter(event) {
    if (event.pointerType === 'touch' || !window.matchMedia('(pointer: fine)').matches) {
      return
    }

    pointerBounds.current = event.currentTarget.getBoundingClientRect()
  }

  function onPointerMove(event) {
    const bounds = pointerBounds.current
    const card = cardRef.current
    if (!bounds || !card || event.pointerType === 'touch') return

    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    card.style.setProperty('--tilt-x', `${-y * 2.4}deg`)
    card.style.setProperty('--tilt-y', `${x * 2.4}deg`)
  }

  function resetPointerTilt() {
    pointerBounds.current = null
    cardRef.current?.style.setProperty('--tilt-x', '0deg')
    cardRef.current?.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <Reveal
      as="article"
      delay={index * 80}
      className="project-card group overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:border-get/50 hover:shadow-[0_20px_50px_-28px_var(--color-glow)]"
      ref={cardRef}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={resetPointerTilt}
    >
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
                  <Tags items={p.stack} animated />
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
                  <StackDiagram layers={p.layers} projectName={p.name} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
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
