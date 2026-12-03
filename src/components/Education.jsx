
import Endpoint from './Endpoint'
import { education as e } from '../data/portfolio'

export default function Education() {
  const [gradeValue, ...gradeLabel] = e.grade.split(' ')

  return (
    <Endpoint
      id="education"
      method="GET"
      path="/education"
      title="Education"
      description="My academic background and the foundations behind my software development journey."
    >
      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Degree information */}
        <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-get-text">
              Academic qualification
            </span>

            <span
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-sunken text-get-text"
              aria-hidden="true"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M3 9l9-5 9 5-9 5-9-5Z" strokeLinejoin="round" />
                <path d="M7 11.2V16c3.2 2.7 6.8 2.7 10 0v-4.8M21 9v7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>

          <h3 className="mt-8 max-w-md text-2xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-3xl">
            {e.degree}
          </h3>

          <p className="mt-4 text-sm font-medium text-muted">
            {e.college}
          </p>

          <p className="mt-1 text-sm text-muted/70">
            {e.school}
          </p>

          <div className="mt-8 border-t border-line pt-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Duration
            </span>
            <p className="mt-2 font-mono text-xs text-ink">
              {e.period}
            </p>
          </div>

          <div className="mt-7 flex items-end justify-between rounded-lg border border-get/20 bg-get/5 p-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Academic score
              </span>

              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-[-0.06em] text-get-text">
                  {gradeValue}
                </span>
                <span className="text-xs text-muted">
                  {gradeLabel.join(' ')}
                </span>
              </div>
            </div>

            <span className="font-mono text-[10px] text-get-text">
              GTU
            </span>
          </div>
        </div>

        {/* Coursework */}
        <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-get-text">
            Academic foundation
          </span>

          <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">
            Relevant coursework
          </h3>

          <p className="mt-2 text-sm leading-6 text-muted">
            Subjects studied during my Information Technology degree.
          </p>

          <ul className="mt-7 space-y-3">
            {e.coursework.map((course, index) => (
              <li
                key={course}
                className="flex items-center gap-3 border-b border-line/70 pb-3 last:border-0 last:pb-0"
              >
                <span className="font-mono text-[10px] text-get-text">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="text-sm text-muted transition-colors hover:text-ink">
                  {course}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Endpoint>
  )
}
