import { motion } from 'framer-motion'
import { EASE } from '../../lib/motion'

/**
 * Animated proficiency bar. The fill grows from 0 to `level`% when the card
 * enters the viewport; a travelling sheen runs across it on card hover.
 */
export default function SkillBar({ name, level, accent = 'var(--color-accent)', index = 0 }) {
  return (
    <li className="group/bar">
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="text-[0.8125rem] font-medium text-ink-muted transition-colors duration-200 group-hover:text-ink">
          {name}
        </span>
        <span className="font-mono text-[0.6875rem] text-ink-faint tabular-nums">{level}%</span>
      </div>

      <div
        className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
        role="progressbar"
        aria-label={name}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: `linear-gradient(90deg, color-mix(in oklab, ${accent} 45%, transparent), ${accent})`,
            boxShadow: `0 0 12px color-mix(in oklab, ${accent} 45%, transparent)`,
          }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.12 + index * 0.07 }}
        >
          {/* Sheen that sweeps the filled portion while the card is hovered */}
          <span className="absolute inset-0 bg-[length:200%_100%] bg-linear-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:animate-shimmer group-hover:opacity-100" />
        </motion.div>
      </div>
    </li>
  )
}
