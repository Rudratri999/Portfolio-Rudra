
import { useLayoutEffect, useRef, useState } from 'react'
import Sidebar from './components/Sidebar'
import { DEFAULT_THEME, themes } from './components/ThemeSwitcher'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import { profile } from './data/portfolio'

function getStoredTheme() {
  const storedTheme = window.localStorage.getItem('portfolio-theme')
  return themes.some((theme) => theme.id === storedTheme)
    ? storedTheme
    : DEFAULT_THEME
}

export default function App() {
  const [selectedTheme, setSelectedTheme] = useState(getStoredTheme)
  const previousTheme = useRef(selectedTheme)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = selectedTheme
    window.localStorage.setItem('portfolio-theme', selectedTheme)

    let transitionTimeout
    if (previousTheme.current !== selectedTheme) {
      document.documentElement.dataset.themeChanging = 'true'
      transitionTimeout = window.setTimeout(() => {
        delete document.documentElement.dataset.themeChanging
      }, 260)
    }
    previousTheme.current = selectedTheme

    const themeColor = getComputedStyle(document.documentElement)
      .getPropertyValue('--color-paper')
      .trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor)

    return () => window.clearTimeout(transitionTimeout)
  }, [selectedTheme])

  return (
    <div className="min-h-screen bg-paper lg:flex">
      {/* Skip navigation */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-get focus:px-5 focus:py-3 focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>

      {/* Navigation */}
      <Sidebar selectedTheme={selectedTheme} onThemeChange={setSelectedTheme} />

      {/* Main content */}
      <main
        id="main"
        className="min-w-0 flex-1 overflow-x-clip px-5 pb-8 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Hero />

          <div className="space-y-24 py-16 sm:space-y-32 sm:py-20 lg:space-y-36">
            <Experience />
            <Projects />
            <Skills />
            <Education />
            <Contact />
          </div>

          {/* Footer */}
          <footer className="flex flex-col gap-5 border-t border-line py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {profile.name}.
              <span className="ml-1">Built with intention.</span>
            </p>

            {profile.resumeFile && (
              <a
                href={profile.resumeFile}
                download
                className="inline-flex w-fit items-center gap-2 transition-colors hover:text-get-text lg:hidden"
              >
                Download resume
                <span aria-hidden="true">↗</span>
              </a>
            )}

            <a
              href="#main"
              className="inline-flex w-fit items-center gap-2 transition-colors hover:text-get-text"
            >
              Back to top
              <span aria-hidden="true">↑</span>
            </a>
          </footer>
        </div>
      </main>
    </div>
  )
}
