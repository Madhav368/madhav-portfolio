import { motion } from 'framer-motion'
import { fadeUp, viewport } from '../../lib/motion'

/**
 * Scroll-triggered entrance wrapper.
 * Every section composes this instead of repeating whileInView boilerplate.
 *
 * @param {object} props
 * @param {import('framer-motion').Variants} [props.variants] Override the default fade-up.
 * @param {number} [props.delay] Seconds to wait before animating.
 * @param {string} [props.as] Element tag to render.
 */
export default function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  as = 'div',
  className = '',
  ...rest
}) {
  const Tag = motion[as] ?? motion.div

  // A variant's own transition wins over the `transition` prop, so the delay
  // has to be merged into the variant itself.
  const resolved = delay
    ? {
        ...variants,
        visible: {
          ...variants.visible,
          transition: { ...variants.visible?.transition, delay },
        },
      }
    : variants

  return (
    <Tag
      className={className}
      variants={resolved}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      {...rest}
    >
      {children}
    </Tag>
  )
}
