
import Endpoint from './Endpoint'
import Reveal from './Reveal'
import Tags from './Tags'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <Endpoint
      id="experience"
      method="GET"
      path="/experience"
      title="Experience"
      description="Where I've worked, what I've built, and the technologies I've worked with."
    >
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute bottom-8 left-[7px] top-3 w-px bg-line" />

        <div className="space-y-12">
          {experience.map((job, index) => (
            <Reveal
              as="article"
              key={`${job.company}-${job.period}`}
              delay={index * 90}
              className="relative pl-9"
            >
              {/* Timeline marker */}
              <span
                className={`absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-[3px] ${
                  index === 0
                    ? 'border-get bg-paper shadow-[0_0_16px_var(--color-glow)]'
                    : 'border-line bg-surface'
                }`}
                aria-hidden="true"
              />

              {/* Company and period */}
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-get-text">
                    {index === 0 ? 'Most recent' : 'Previous experience'}
                  </span>

                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                      {job.company}
                    </h3>

                    {job.isCurrent && (
                      <span
                        role="status"
                        className="employment-status inline-flex items-center gap-1.5 text-[11px] font-medium"
                      >
                        <span
                          className="employment-dot h-1.5 w-1.5 rounded-full"
                          aria-hidden="true"
                        />
                        Currently Working
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm font-medium text-muted">
                    {job.title}
                  </p>
                </div>

                <span className="w-fit shrink-0 rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-[10px] text-muted sm:mt-1">
                  {job.period}
                </span>
              </div>

              {/* Responsibilities */}
              <ul className="mt-6 space-y-3">
                {job.points.map((point, pointIndex) => (
                  <li
                    key={pointIndex}
                    className="flex gap-3 text-sm leading-7 text-muted"
                  >
                    <span
                      className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-get/70"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="mt-6">
                <span className="mb-3 block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Technologies
                </span>

                <Tags items={job.stack} />
              </div>

              {index !== experience.length - 1 && (
                <div className="mt-10 border-b border-line" />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </Endpoint>
  )
}
