import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../../data/portfolio'
import { useActiveSection } from '../../hooks/useActiveSection'
import { EASE } from '../../lib/motion'
import Button from '../ui/Button'

const SECTION_IDS = navLinks.map((link) => link.id)

/**
 * Sticky navigation.
 * - Turns from transparent to frosted after the first scroll
 * - Highlights the section in view with a shared layout pill
 * - Collapses into a full-width sheet on mobile
 */
export default function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 12))

  // Close the mobile sheet if the viewport grows past the breakpoint.
  useEffect(() => {
    if (!open) return
    const mql = window.matchMedia('(min-width: 1024px)')
    const close = () => setOpen(false)
    mql.addEventListener('change', close)
    return () => mql.removeEventListener('change', close)
  }, [open])

  // Prevent the page behind the mobile sheet from scrolling.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleNavigate = (event, id) => {
    event.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    // Keep the URL shareable without the jump that a raw hash change causes.
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'border-b border-hairline bg-canvas/70 backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="shell flex h-[68px] items-center justify-between gap-4"
        >
          {/* Wordmark */}
          <a
            href="#home"
            onClick={(event) => handleNavigate(event, 'home')}
            className="group flex items-center gap-2.5"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-xl glass">
              <span className="text-gradient text-sm font-bold tracking-tight">MA</span>
              <span className="absolute inset-0 rounded-xl bg-accent/0 transition-colors duration-300 group-hover:bg-accent/10" />
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-ink sm:block">
              {profile.name}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 rounded-full border border-hairline bg-white/[0.03] p-1 backdrop-blur-md lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => handleNavigate(event, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative block rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium transition-colors duration-200 ${
                      isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full border border-hairline-strong bg-linear-to-b from-white/[0.12] to-white/[0.04]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              href={profile.resume}
              download
              size="sm"
              icon={Download}
              className="hidden sm:inline-flex"
            >
              Resume
            </Button>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-9 w-9 place-items-center rounded-lg glass text-ink-muted transition-colors hover:text-ink lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.button
            key="scrim"
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 -z-10 h-svh w-full cursor-default bg-canvas/80 backdrop-blur-sm lg:hidden"
          />
        )}
        {open && (
          <motion.div
            key="sheet"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="border-b border-hairline bg-canvas/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="shell flex flex-col gap-1 py-4">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index, ease: EASE }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => handleNavigate(event, link.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      active === link.id
                        ? 'bg-white/[0.06] text-ink'
                        : 'text-ink-muted hover:bg-white/[0.04] hover:text-ink'
                    }`}
                  >
                    {link.label}
                    <span className="font-mono text-[0.625rem] text-ink-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </a>
                </motion.li>
              ))}
              <li className="mt-2">
                <Button href={profile.resume} download icon={Download} className="w-full">
                  Download Resume
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
