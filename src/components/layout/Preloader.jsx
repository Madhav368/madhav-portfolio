import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE } from '../../lib/motion'
import { profile } from '../../data/portfolio'

/**
 * Brief branded loading state.
 * It deliberately does *not* gate the app on a timer alone — it waits for the
 * window `load` event (fonts, hero paint) and then holds for a minimum beat so
 * the transition reads as intentional rather than a flash.
 */
const MIN_DURATION = 900

export default function Preloader({ onDone }) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const started = performance.now()

    const finish = () => {
      const elapsed = performance.now() - started
      const wait = Math.max(0, MIN_DURATION - elapsed)
      window.setTimeout(() => {
        setDone(true)
        onDone?.()
      }, wait)
    }

    if (document.readyState === 'complete') {
      finish()
    } else {
      window.addEventListener('load', finish, { once: true })
      // Safety net: never trap the visitor behind a stalled asset.
      const failsafe = window.setTimeout(finish, 2500)
      return () => {
        window.removeEventListener('load', finish)
        window.clearTimeout(failsafe)
      }
    }
  }, [onDone])

  // Lock scrolling while the overlay is up.
  useEffect(() => {
    document.body.style.overflow = done ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [done])

  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-canvas"
          exit={{ opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div className="flex flex-col items-center gap-6">
            {/* Monogram with a pulsing halo */}
            <div className="relative grid h-16 w-16 place-items-center">
              <motion.span
                className="absolute inset-0 rounded-2xl border border-accent/40"
                animate={{ scale: [1, 1.35], opacity: [0.7, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
              />
              <div className="grid h-16 w-16 place-items-center rounded-2xl glass">
                <span className="text-gradient text-xl font-semibold tracking-tight">
                  {initials}
                </span>
              </div>
            </div>

            {/* Indeterminate progress rail */}
            <div className="h-[3px] w-40 overflow-hidden rounded-full bg-white/[0.07]">
              <motion.div
                className="h-full w-1/2 rounded-full bg-linear-to-r from-sky via-accent to-violet"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="font-mono text-[0.6875rem] tracking-[0.25em] text-ink-faint uppercase"
            >
              Loading portfolio
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
