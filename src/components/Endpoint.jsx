
import MethodBadge from './MethodBadge'

export default function Endpoint({
  id,
  method = 'GET',
  path,
  title,
  description,
  children,
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-28"
    >
      {/* Section heading */}
      <div className="mb-9">
        <div className="flex flex-wrap items-center gap-3">
          <MethodBadge method={method} />

          <span className="font-mono text-xs text-muted">
            {path}
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h2
              id={`${id}-title`}
              className="text-3xl font-semibold tracking-[-0.045em] text-ink sm:text-4xl lg:text-5xl"
            >
              {title}
              <span className="text-get-text">.</span>
            </h2>

            {description && (
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                {description}
              </p>
            )}
          </div>

          <span
            className="hidden font-mono text-xs text-muted/50 sm:block"
            aria-hidden="true"
          >
            {`{ }`}
          </span>
        </div>
      </div>

      {/* Section content */}
      <div className="min-w-0">
        {children}
      </div>
    </section>
  )
}
