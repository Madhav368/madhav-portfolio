/**
 * Shared Framer Motion variants and transitions.
 * Centralised so every section enters with the same rhythm — the thing that
 * separates a designed site from a pile of independent animations.
 */

export const EASE = [0.16, 1, 0.3, 1] // ease-out-expo

export const transition = {
  base: { duration: 0.6, ease: EASE },
  slow: { duration: 0.9, ease: EASE },
  snappy: { duration: 0.35, ease: EASE },
  spring: { type: 'spring', stiffness: 260, damping: 26, mass: 0.9 },
}

/** Fade + rise. The default entrance for almost everything. */
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: transition.base },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transition.slow },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: transition.base },
}

export const slideInLeft = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: transition.base },
}

export const slideInRight = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: transition.base },
}

/** Parent wrapper that cascades children. */
export const stagger = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
})

/**
 * Viewport config used by every scroll-triggered section.
 * `amount` stays low on purpose: stagger containers can be several screens
 * tall, and a higher threshold would leave their children invisible on phones.
 */
export const viewport = { once: true, amount: 0.1, margin: '0px 0px -60px 0px' }
