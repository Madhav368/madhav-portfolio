import { useEffect } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { useHasFinePointer, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

/**
 * A soft light that trails the cursor.
 * Rendered only for fine pointers (skipped on touch) and disabled under
 * reduced-motion. Position is held in motion values so the component never
 * re-renders while the mouse moves.
 */
export default function CursorGlow() {
  const finePointer = useHasFinePointer()
  const reduced = usePrefersReducedMotion()
  const enabled = finePointer && !reduced

  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  // A little lag makes the glow feel like light rather than a cursor sprite.
  const springX = useSpring(x, { stiffness: 180, damping: 26, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 180, damping: 26, mass: 0.6 })

  useEffect(() => {
    if (!enabled) return
    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled, x, y])

  const background = useMotionTemplate`radial-gradient(420px circle at ${springX}px ${springY}px, rgba(99,102,241,0.10), rgba(168,85,247,0.06) 40%, transparent 70%)`

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden md:block"
      style={{ background }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    />
  )
}
