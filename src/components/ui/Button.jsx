import { motion } from 'framer-motion'

/**
 * One button, three visual weights, renders as <a> or <button> depending on
 * whether an href is supplied. Keeping this in one place is what keeps the CTA
 * styling identical in the hero, the contact block and the navbar.
 */
const VARIANTS = {
  primary:
    'text-white bg-linear-to-r from-accent-deep via-accent to-violet shadow-[0_8px_30px_-8px_rgba(99,102,241,0.65)] hover:shadow-[0_12px_40px_-8px_rgba(139,92,246,0.75)] border border-white/10',
  secondary:
    'text-ink glass hover:border-hairline-strong hover:bg-white/[0.07]',
  ghost: 'text-ink-muted hover:text-ink hover:bg-white/[0.05] border border-transparent',
}

const SIZES = {
  sm: 'h-9 px-4 text-[0.8125rem] gap-1.5 rounded-lg',
  md: 'h-11 px-5 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-[0.9375rem] gap-2 rounded-xl',
}

export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  className = '',
  download = false,
  external = false,
  ...rest
}) {
  const Tag = href ? motion.a : motion.button
  const linkProps = href
    ? {
        href,
        ...(download ? { download: '' } : {}),
        ...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {}),
      }
    : { type: 'button' }

  return (
    <Tag
      {...linkProps}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap transition-colors duration-200 select-none ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {Icon && <Icon size={16} strokeWidth={2} aria-hidden="true" />}
      {children}
      {IconRight && <IconRight size={16} strokeWidth={2} aria-hidden="true" />}
    </Tag>
  )
}
