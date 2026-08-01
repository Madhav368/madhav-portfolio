import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useState } from 'react'

const RADIUS = 21
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/**
 * Floating "scroll to top" control.
 * Appears once the visitor is ~70% of a viewport down the page and draws a
 * circular progress ring around itself as they keep scrolling.
 */
export default function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll()
  const [visible, setVisible] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > window.innerHeight * 0.7)
  })

  // Driven as a motion value so the ring redraws without re-rendering React.
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 26 })
  const dashOffset = useTransform(smoothProgress, [0, 1], [CIRCUMFERENCE, 0])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="group fixed right-5 bottom-5 z-50 grid h-12 w-12 place-items-center rounded-full glass text-ink-muted shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] hover:text-ink md:right-8 md:bottom-8"
        >
          {/* Progress ring */}
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
            <circle
              cx="24"
              cy="24"
              r={RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
            />
            <motion.circle
              cx="24"
              cy="24"
              r={RADIUS}
              fill="none"
              stroke="url(#backToTopGradient)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              style={{ strokeDashoffset: dashOffset }}
            />
            <defs>
              <linearGradient id="backToTopGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
          <ArrowUp
            size={18}
            strokeWidth={2.2}
            className="transition-transform duration-300 group-hover:-translate-y-0.5"
          />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
