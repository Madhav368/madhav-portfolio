import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * Thin gradient bar pinned to the top of the viewport that tracks read
 * progress. Uses scaleX on the compositor — no layout work while scrolling.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-linear-to-r from-sky via-accent to-violet shadow-[0_0_12px_rgba(99,102,241,0.6)]"
    />
  )
}
