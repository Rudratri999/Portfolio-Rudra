
import Endpoint from './Endpoint'
import { skills } from '../data/portfolio'

export default function Skills() {
  return (
    <Endpoint
      id="skills"
      method="GET"
      path="/skills"
      title="Skills"
      description="Technologies, tools and practices I use to build and work on full-stack applications."
    >
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {skills.map((group, index) => (
          <div
            key={group.group}
            className={`grid gap-5 px-5 py-6 sm:grid-cols-[13rem_1fr] sm:gap-8 sm:px-7 ${
              index !== skills.length - 1 ? 'border-b border-line' : ''
            }`}
          >
            <div>
              <span className="font-mono text-[10px] text-get-text">
                0{index + 1}
              </span>

              <h3 className="mt-2 text-sm font-semibold text-ink">
                {group.group}
              </h3>
            </div>

            <ul
              className="flex flex-wrap content-start gap-2"
              aria-label={group.group}
            >
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-line bg-sunken px-3 py-2 text-xs text-muted transition-colors hover:border-get/50 hover:text-get-text"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-4 font-mono text-[10px] text-muted/60">
        // Skills are grouped by area of use.
      </p>
    </Endpoint>
  )
}
