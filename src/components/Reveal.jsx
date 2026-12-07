import { motion } from 'motion/react'
import usePrefersReducedMotion from './usePrefersReducedMotion'

const motionElements = {
  article: motion.article,
  div: motion.div,
}

export default function Reveal({
  as: Element = 'div',
  delay = 0,
  className = '',
  children,
  ...props
}) {
  const MotionElement = motionElements[Element] ?? motion.div
  const shouldReduceMotion = usePrefersReducedMotion()

  return (
    <MotionElement
      {...props}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -40px 0px' }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : delay / 1000,
        ease: [0.2, 0.7, 0.2, 1],
      }}
      className={className}
    >
      {children}
    </MotionElement>
  )
}
