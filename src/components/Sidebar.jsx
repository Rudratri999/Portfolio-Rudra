
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { profile, contact, socials, sections } from '../data/portfolio'
import ThemeSwitcher from './ThemeSwitcher'

const ids = sections.map((s) => s.id)

function useActiveSection() {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - window.innerHeight * 0.3) -
              Math.abs(b.boundingClientRect.top - window.innerHeight * 0.3),
          )[0]

        if (activeEntry) setActive(activeEntry.target.id)
      },
      { rootMargin: '-20% 0px -65% 0px' },
    )

    ids.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return active
}

function useIndicator(active, axis) {
  const refs = useRef({})
  const [box, setBox] = useState(null)

  useLayoutEffect(() => {
    const measure = () => {
      const element = refs.current[active]
      if (!element) return

      setBox(
        axis === 'y'
          ? {
              transform: `translateY(${element.offsetTop}px)`,
              height: element.offsetHeight,
            }
          : {
              transform: `translateX(${element.offsetLeft}px)`,
              width: element.offsetWidth,
            },
      )

      if (axis === 'x') {
        element.scrollIntoView({
          block: 'nearest',
          inline: 'nearest',
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
        })
      }
    }

    measure()
    window.addEventListener('resize', measure)

    return () => window.removeEventListener('resize', measure)
  }, [active, axis])

  return [refs, box]
}

const initials = profile.name
  .split(' ')
  .map((word) => word[0])
  .join('')
  .slice(0, 2)

export default function Sidebar({ selectedTheme, onThemeChange }) {
  const active = useActiveSection()
  const [vRefs, vBox] = useIndicator(active, 'y')
  const [hRefs, hBox] = useIndicator(active, 'x')

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[290px] shrink-0 flex-col border-r border-line bg-surface/70 px-7 py-9 backdrop-blur-xl lg:flex">

        {/* Identity */}
        <a href="#about" className="group flex items-center gap-4">
          <span
            className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-get font-mono text-sm font-medium text-paper transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-105"
            aria-hidden="true"
          >
            {initials}
          </span>

          <span className="min-w-0">
            <span className="block truncate text-base font-semibold tracking-tight text-ink">
              {profile.name}
            </span>
            <span className="mt-1 block truncate text-xs text-muted">
              {profile.role}
            </span>
          </span>
        </a>

        {/* Navigation label */}
        <div className="mb-4 mt-16 flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Navigation
          </span>
          <span className="h-px flex-1 bg-line" />
          <ThemeSwitcher selectedTheme={selectedTheme} onThemeChange={onThemeChange} />
        </div>

        {/* Navigation */}
        <nav aria-label="Sections">
          <ul className="relative space-y-1">
            {vBox && (
              <span
                className="absolute inset-x-0 top-0 rounded-lg border border-line bg-surface transition-[transform,height] duration-300 ease-out"
                style={vBox}
                aria-hidden="true"
              >
                <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-get" />
              </span>
            )}

            {sections.map((section, index) => {
              const isActive = active === section.id

              return (
                <li
                  key={section.id}
                  ref={(element) => {
                    vRefs.current[section.id] = element
                  }}
                  className="relative"
                >
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group flex items-center justify-between gap-3 rounded-lg px-4 py-3 transition-colors duration-200 ${
                      isActive
                        ? 'text-get-text'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`font-mono text-[10px] ${
                          isActive ? 'text-get-text' : 'text-muted/50'
                        }`}
                      >
                        0{index + 1}
                      </span>

                      <span
                        className={`text-sm ${
                          isActive ? 'font-semibold' : 'font-medium'
                        }`}
                      >
                        {section.label}
                      </span>
                    </span>

                    <span
                      className={`font-mono text-[10px] transition-colors ${
                        isActive
                          ? 'text-get-text'
                          : 'text-muted/40 group-hover:text-muted'
                      }`}
                    >
                      {section.path}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Bottom section */}
        <div className="mt-auto space-y-7">

          {/* Location */}
          <div className="border-t border-line pt-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Based in
            </span>

            <p className="mt-2 text-sm font-medium text-ink">
              {profile.location}
            </p>
          </div>

          {/* Social links */}
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Connect
            </span>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted underline-offset-4 transition-colors hover:text-get-text hover:underline"
                >
                  {social.label}
                  <span className="ml-1 text-[10px]">↗</span>
                </a>
              ))}
            </div>

            <a
              href={`mailto:${contact.email}`}
              className="mt-4 block break-all text-xs text-muted transition-colors hover:text-get-text"
            >
              {contact.email}
            </a>
          </div>

          {/* Resume */}
          {profile.resumeFile && (
            <a
              href={profile.resumeFile}
              download
              className="group flex items-center justify-between rounded-lg border border-line px-4 py-3 text-sm font-medium transition-all duration-200 hover:border-get hover:bg-tint"
            >
              <span>Download resume</span>

              <svg
                className="h-4 w-4 text-muted transition-all group-hover:translate-y-0.5 group-hover:text-get-text"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path
                  d="M8 2v8M4.5 6.5 8 10l3.5-3.5M3 13h10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          )}
        </div>
      </aside>

      {/* Mobile / tablet navigation */}
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between gap-4 px-5 pt-3">
          <a href="#about" className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-get font-mono text-[10px] font-medium text-paper">
              {initials}
            </span>

            <span className="truncate text-sm font-semibold text-ink">
              {profile.name}
            </span>
          </a>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeSwitcher selectedTheme={selectedTheme} onThemeChange={onThemeChange} />
            <a
              href={`mailto:${contact.email}`}
              className="text-xs font-medium text-get-text transition-opacity hover:opacity-70"
            >
              Let's talk ↗
            </a>
          </div>
        </div>

        <nav
          aria-label="Sections"
          className="overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="relative flex w-max gap-1 py-3">
            {hBox && (
              <span
                className="absolute bottom-2 left-0 top-2 rounded-lg border border-line bg-surface transition-[transform,width] duration-500 ease-out"
                style={hBox}
                aria-hidden="true"
              >
                <span className="absolute bottom-0 left-1/2 h-[2px] w-5 -translate-x-1/2 bg-get" />
              </span>
            )}

            {sections.map((section) => (
              <li
                key={section.id}
                ref={(element) => {
                  hRefs.current[section.id] = element
                }}
                className="relative"
              >
                <a
                  href={`#${section.id}`}
                  aria-current={active === section.id ? 'location' : undefined}
                  className={`block whitespace-nowrap rounded-lg px-3.5 py-2 text-xs transition-colors ${
                    active === section.id
                      ? 'font-semibold text-get-text'
                      : 'font-medium text-muted hover:text-ink'
                  }`}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  )
}
