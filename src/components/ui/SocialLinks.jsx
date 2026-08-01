import { motion } from 'framer-motion'
import { socials } from '../../data/socials'

/** Row of icon buttons linking out to GitHub, LinkedIn, LeetCode and email. */
export default function SocialLinks({ size = 18, className = '', itemClassName = '' }) {
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {socials.map(({ id, label, href, Icon }) => (
        <li key={id}>
          <motion.a
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noreferrer noopener"
            aria-label={label}
            title={label}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className={`grid h-10 w-10 place-items-center rounded-xl glass text-ink-muted transition-colors duration-200 hover:border-accent/40 hover:text-ink ${itemClassName}`}
          >
            <Icon size={size} />
          </motion.a>
        </li>
      ))}
    </ul>
  )
}
