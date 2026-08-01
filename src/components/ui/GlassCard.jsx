import { useCallback, useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'

/**
 * Frosted card with a pointer-following spotlight and a gradient border that
 * fades in on hover. The spotlight is driven by motion values written straight
 * to CSS custom properties, so it never triggers a React re-render.
 *
 * @param {object} props
 * @param {boolean} [props.interactive] Enable hover lift + spotlight.
 * @param {string} [props.glow] Tailwind colour token used for the hover glow.
 */
export default function GlassCard({
  children,
  className = '',
  interactive = true,
  glow = 'var(--color-accent)',
  as: Tag = motion.div,
  ...rest
}) {
  const ref = useRef(null)
  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)

  const handleMouseMove = useCallback(
    (event) => {
      if (!interactive || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      mouseX.set(event.clientX - rect.left)
      mouseY.set(event.clientY - rect.top)
    },
    [interactive, mouseX, mouseY],
  )

  const tint = `color-mix(in oklab, ${glow} 16%, transparent)`
  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, ${tint}, transparent 72%)`

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      whileHover={interactive ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`group relative overflow-hidden rounded-2xl glass transition-colors duration-300 hover:border-hairline-strong ${className}`}
      {...rest}
    >
      {interactive && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: spotlight }}
        />
      )}
      <div className="relative">{children}</div>
    </Tag>
  )
}
