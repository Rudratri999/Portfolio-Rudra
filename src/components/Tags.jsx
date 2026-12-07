
import { motion } from 'motion/react'
import usePrefersReducedMotion from './usePrefersReducedMotion'

const tagVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: { opacity: 1, y: 0 },
}

export default function Tags({ items = [], animated = false }) {
  const List = animated ? motion.ul : 'ul'
  const Tag = animated ? motion.li : 'li'
  const shouldReduceMotion = usePrefersReducedMotion()
  const animationProps = animated
    ? {
        initial: shouldReduceMotion ? false : 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.15 },
        variants: shouldReduceMotion ? undefined : {
          hidden: {},
          visible: { transition: { staggerChildren: 0.045 } },
        },
      }
    : {}

  return (
    <List
      className="flex flex-wrap gap-2"
      aria-label="Technologies"
      {...animationProps}
    >
      {items.map((item) => (
        <Tag
          key={item}
          {...(animated ? { variants: tagVariants } : {})}
          className="inline-flex items-center rounded-md border border-line bg-tint/60 px-2.5 py-1.5 font-mono text-[11px] text-ink/80 transition-all duration-200 hover:border-get/50 hover:bg-get/5 hover:text-get-text"
        >
          <span
            className="mr-2 h-1.5 w-1.5 rounded-full bg-get/60"
            aria-hidden="true"
          />
          {item}
        </Tag>
      ))}
    </List>
  )
}
