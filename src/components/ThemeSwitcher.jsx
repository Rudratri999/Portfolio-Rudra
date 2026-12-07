import { useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export const DEFAULT_THEME = 'midnight-blue'

export const themes = [
  { id: 'midnight-blue', name: 'Midnight Blue' },
  { id: 'neon-lime', name: 'Neon Lime' },
  { id: 'dark-cyan', name: 'Dark Cyan' },
  { id: 'soft-violet', name: 'Soft Violet' },
  { id: 'forest-mint', name: 'Forest Mint' },
  { id: 'graphite-orange', name: 'Graphite Orange' },
  { id: 'platinum', name: 'Platinum' },
  { id: 'arctic-white', name: 'Arctic White' },
  { id: 'warm-ivory', name: 'Warm Ivory' },
]

const themeGroups = [
  { label: 'Dark themes', themes: themes.slice(0, 7) },
  { label: 'Light themes', themes: themes.slice(7) },
]

export default function ThemeSwitcher({ selectedTheme, onThemeChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef(null)
  const popoverRef = useRef(null)
  const triggerRef = useRef(null)
  const optionRefs = useRef([])
  const popoverId = useId()
  const selected = themes.find((theme) => theme.id === selectedTheme) ?? themes[0]

  function focusOption(index) {
    const option = optionRefs.current[index]
    option?.focus()
    option?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  useLayoutEffect(() => {
    if (!isOpen) return undefined

    const optionIndex = themes.findIndex((theme) => theme.id === selectedTheme)

    function positionPopover() {
      const trigger = triggerRef.current
      const popover = popoverRef.current
      if (!trigger || !popover) return

      const viewportWidth = document.documentElement.clientWidth
      const viewportHeight = window.innerHeight
      const margin = 12
      const gap = 8
      const triggerRect = trigger.getBoundingClientRect()
      const width = popover.getBoundingClientRect().width
      const maxHeight = Math.max(0, viewportHeight - margin * 2)

      popover.style.maxHeight = `${maxHeight}px`
      const desiredHeight = Math.min(popover.scrollHeight, maxHeight)
      const spaceBelow = viewportHeight - margin - triggerRect.bottom - gap
      const spaceAbove = triggerRect.top - margin - gap
      const placeBelow = desiredHeight <= spaceBelow || spaceBelow >= spaceAbove
      const availableHeight = Math.max(
        0,
        Math.min(maxHeight, placeBelow ? spaceBelow : spaceAbove),
      )

      popover.style.maxHeight = `${availableHeight}px`
      const height = popover.getBoundingClientRect().height
      const left = Math.max(
        margin,
        Math.min(triggerRect.right - width, viewportWidth - width - margin),
      )
      const top = placeBelow
        ? triggerRect.bottom + gap
        : triggerRect.top - gap - height

      popover.style.left = `${left}px`
      popover.style.top = `${Math.max(0, Math.min(top, viewportHeight - height))}px`
    }

    positionPopover()
    focusOption(optionIndex)

    function onPointerDown(event) {
      if (
        !rootRef.current?.contains(event.target) &&
        !popoverRef.current?.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', positionPopover)
    window.addEventListener('scroll', positionPopover)

    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', positionPopover)
      window.removeEventListener('scroll', positionPopover)
    }
  }, [isOpen, selectedTheme])

  function chooseTheme(themeId) {
    onThemeChange(themeId)
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  function onOptionKeyDown(event, index) {
    let nextIndex

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % themes.length
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + themes.length) % themes.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = themes.length - 1
    } else {
      return
    }

    event.preventDefault()
    onThemeChange(themes[nextIndex].id)
    focusOption(nextIndex)
  }

  return (
    <div ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={`Color theme: ${selected.name}`}
        aria-expanded={isOpen}
        aria-controls={popoverId}
        title="Choose color theme"
        onClick={() => setIsOpen((open) => !open)}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-get/50 hover:bg-tint hover:text-get-text"
      >
        <svg
          className="h-[18px] w-[18px]"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path
            d="M10 2.5a7.5 7.5 0 1 0 0 15h1.1a1.8 1.8 0 0 0 1.3-3.1 1.3 1.3 0 0 1 .9-2.2h1.2A3 3 0 0 0 17.5 9.2 7.5 7.5 0 0 0 10 2.5Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="6.5" cy="9" r=".8" fill="currentColor" stroke="none" />
          <circle cx="9.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
          <circle cx="13" cy="7" r=".8" fill="currentColor" stroke="none" />
        </svg>
      </button>

      {isOpen && createPortal(
        <div
          ref={popoverRef}
          id={popoverId}
          className="theme-popover theme-popover-enter fixed z-[100] flex w-[min(18rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-xl border border-line bg-surface p-2"
          style={{ left: 0, top: 0 }}
        >
          <div className="px-3 pb-2 pt-2">
            <p className="text-sm font-semibold text-ink">Color theme</p>
            <p className="mt-1 text-xs text-muted">Choose your preferred palette</p>
          </div>

          <div
            role="radiogroup"
            aria-label="Color themes"
            className="min-h-0 max-h-[min(60vh,24rem)] overflow-y-auto overscroll-contain"
          >
            {themeGroups.map((group) => (
              <div key={group.label}>
                <p className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {group.label}
                </p>
                {group.themes.map((theme) => {
                  const index = themes.findIndex((item) => item.id === theme.id)
                  const isSelected = selectedTheme === theme.id

                  return (
                    <button
                      key={theme.id}
                      ref={(element) => {
                        optionRefs.current[index] = element
                      }}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      tabIndex={isSelected ? 0 : -1}
                      onKeyDown={(event) => onOptionKeyDown(event, index)}
                      onClick={() => chooseTheme(theme.id)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-tint focus-visible:outline-offset-[-2px] ${
                        isSelected ? 'bg-tint text-ink' : 'text-muted'
                      }`}
                    >
                      <span
                        data-theme={theme.id}
                        className="flex h-5 w-8 shrink-0 overflow-hidden rounded border border-line"
                      >
                        <span className="theme-swatch-background h-full w-1/2" />
                        <span className="theme-swatch-accent h-full w-1/2" />
                      </span>
                      <span className="flex-1">{theme.name}</span>
                      {isSelected && (
                        <svg
                          className="h-4 w-4 text-get-text"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          aria-hidden="true"
                        >
                          <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </div>,
        document.body,
      )}
    </div>
  )
}
