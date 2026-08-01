import { motion } from 'framer-motion'
import { fadeUp, stagger, viewport } from '../../lib/motion'

/**
 * Consistent section header: small eyebrow label, large title, optional lede.
 *
 * @param {object} props
 * @param {string} props.eyebrow Short kicker above the title.
 * @param {string} props.title Section title (supports a highlighted tail).
 * @param {string} [props.highlight] Trailing words of the title to gradient-fill.
 * @param {string} [props.lede] Supporting sentence under the title.
 * @param {boolean} [props.center] Center-align instead of left-align.
 */
export default function SectionHeading({ eyebrow, title, highlight, lede, center = false }) {
  return (
    <motion.header
      variants={stagger(0.09)}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && (
        <motion.div variants={fadeUp} className="mb-4 flex items-center gap-3">
          {!center && <span className="h-px w-8 bg-linear-to-r from-accent to-transparent" />}
          <span className="font-mono text-xs tracking-[0.22em] text-accent-soft uppercase">
            {eyebrow}
          </span>
          {center && (
            <span className="hidden h-px w-8 bg-linear-to-r from-accent to-transparent sm:block" />
          )}
        </motion.div>
      )}

      <motion.h2
        variants={fadeUp}
        className="text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl md:text-[2.75rem] md:leading-[1.1]"
      >
        {title}
        {highlight && (
          <>
            {' '}
            <span className="text-gradient">{highlight}</span>
          </>
        )}
      </motion.h2>

      {lede && (
        <motion.p
          variants={fadeUp}
          className={`mt-4 text-base leading-relaxed text-pretty text-ink-muted sm:text-lg ${
            center ? 'mx-auto' : ''
          }`}
        >
          {lede}
        </motion.p>
      )}
    </motion.header>
  )
}
