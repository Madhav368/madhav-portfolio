import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin, MousePointerClick } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { EASE, fadeUp, stagger } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import Button from '../ui/Button'
import SocialLinks from '../ui/SocialLinks'

/**
 * Rotating job-title line under the name.
 * Built as a vertical reel rather than a swap so there is never a frame where
 * the line is empty, and so the row keeps a stable height.
 */
function RoleRotator({ roles }) {
  const [index, setIndex] = useState(0)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % roles.length), 2800)
    return () => window.clearInterval(id)
  }, [roles.length, reduced])

  return (
    <span className="block h-[1.4em] overflow-hidden">
      <motion.span
        className="block"
        animate={{ y: `-${index * 1.4}em` }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        {roles.map((role) => (
          <span key={role} className="text-gradient block h-[1.4em] leading-[1.4em] font-semibold">
            {role}
          </span>
        ))}
      </motion.span>
    </span>
  )
}

/** Decorative "who am I" snippet — reinforces the engineer positioning. */
function CodeCard() {
  const lines = [
    { n: 1, content: <><span className="text-violet">const</span> <span className="text-sky">engineer</span> <span className="text-ink-faint">=</span> {'{'}</> },
    { n: 2, content: <>{'  '}<span className="text-ink-muted">name</span>: <span className="text-teal">'Madhav Aggarwal'</span>,</> },
    { n: 3, content: <>{'  '}<span className="text-ink-muted">school</span>: <span className="text-teal">'NSUT Delhi'</span>,</> },
    { n: 4, content: <>{'  '}<span className="text-ink-muted">focus</span>: [<span className="text-teal">'MERN'</span>, <span className="text-teal">'GenAI'</span>, <span className="text-teal">'DSA'</span>],</> },
    { n: 5, content: <>{'  '}<span className="text-ink-muted">solved</span>: <span className="text-accent-soft">1200</span>,</> },
    { n: 6, content: <>{'  '}<span className="text-ink-muted">shipping</span>: <span className="text-accent-soft">true</span>,</> },
    { n: 7, content: <>{'}'}</> },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
      className="relative w-full max-w-md"
      style={{ perspective: 1000 }}
    >
      {/* Glow behind the card */}
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-linear-to-tr from-accent/25 via-violet/15 to-sky/20 blur-3xl" />

      <div className="overflow-hidden rounded-2xl glass shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-hairline bg-white/[0.03] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 font-mono text-[0.6875rem] text-ink-faint">profile.js</span>
        </div>

        <pre className="overflow-x-auto px-4 pt-4 pb-5 font-mono text-[0.78rem] leading-6">
          <code>
            {lines.map((line, i) => (
              <motion.div
                key={line.n}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.08, duration: 0.4, ease: EASE }}
                className="flex gap-4 whitespace-pre"
              >
                <span className="w-3 shrink-0 text-right text-ink-faint/60 select-none">
                  {line.n}
                </span>
                <span className="text-ink">{line.content}</span>
              </motion.div>
            ))}
          </code>
        </pre>
      </div>

      {/* Floating chips */}
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-7 -right-7 rounded-xl glass px-3 py-2 shadow-lg"
      >
        <p className="font-mono text-[0.625rem] text-ink-faint">CGPA</p>
        <p className="text-sm font-semibold text-ink">8.15</p>
      </motion.div>

      <motion.div
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
        className="absolute -bottom-9 -left-9 rounded-xl glass px-3 py-2 shadow-lg"
      >
        <p className="font-mono text-[0.625rem] text-ink-faint">LeetCode</p>
        <p className="text-sm font-semibold text-ink">1200+ solved</p>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section id="home" className="relative flex min-h-svh items-center pt-28 pb-20 md:pt-32">
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
          {/* Copy column */}
          <motion.div variants={stagger(0.1, 0.15)} initial="hidden" animate="visible">
            {/* Availability pill */}
            <motion.div variants={fadeUp} className="mb-6 inline-flex">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-white/[0.04] py-1.5 pr-4 pl-2.5 text-xs text-ink-muted backdrop-blur-md">
                <span className="relative grid h-4 w-4 place-items-center">
                  <span className="absolute h-2 w-2 animate-pulse-ring rounded-full bg-teal" />
                  <span className="h-2 w-2 rounded-full bg-teal" />
                </span>
                {profile.availability}
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-accent-soft uppercase"
            >
              <MapPin size={13} aria-hidden="true" />
              {profile.location}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-4 text-xl font-medium tracking-tight text-ink-muted sm:text-2xl"
            >
              <RoleRotator roles={profile.roles} />
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-ink-muted sm:text-lg"
            >
              {profile.tagline}
            </motion.p>

            {/* Calls to action */}
            {/* Full-width and thumb-friendly on phones, inline from sm up */}
            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Button size="lg" iconRight={ArrowRight} onClick={() => scrollTo('projects')}>
                View Projects
              </Button>
              <Button
                size="lg"
                variant="secondary"
                icon={Download}
                href={profile.resume}
                download
              >
                Download Resume
              </Button>
              <Button size="lg" variant="ghost" icon={Mail} onClick={() => scrollTo('contact')}>
                Contact Me
              </Button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-9 flex items-center gap-5">
              <SocialLinks />
              <span className="hidden h-px flex-1 rule-gradient sm:block" />
            </motion.div>
          </motion.div>

          {/* Visual column */}
          <div className="hidden justify-self-center lg:block">
            <CodeCard />
          </div>
        </div>

        {/* Scroll cue */}
        <motion.button
          type="button"
          onClick={() => scrollTo('about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-16 flex items-center gap-2 text-xs text-ink-faint transition-colors hover:text-ink-muted lg:mt-20"
          aria-label="Scroll to About section"
        >
          <MousePointerClick size={14} aria-hidden="true" />
          <span className="font-mono tracking-[0.18em] uppercase">Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block"
          >
            ↓
          </motion.span>
        </motion.button>
      </div>
    </section>
  )
}
