import { motion } from 'framer-motion'
import { GraduationCap, Sparkles } from 'lucide-react'
import { about, education, stats } from '../../data/portfolio'
import { fadeUp, slideInRight, stagger, viewport } from '../../lib/motion'
import Counter from '../ui/Counter'
import GlassCard from '../ui/GlassCard'
import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'

/** Headline numbers, animated on first view. */
function StatsGrid() {
  return (
    <motion.ul
      variants={stagger(0.09)}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="grid grid-cols-2 gap-4 lg:grid-cols-4"
    >
      {stats.map((stat) => (
        <motion.li key={stat.label} variants={fadeUp}>
          <GlassCard className="h-full p-5">
            <p className="text-3xl font-semibold tracking-tight text-ink sm:text-[2rem]">
              <span className="text-gradient">
                <Counter
                  value={stat.value}
                  decimals={stat.decimals ?? 0}
                  suffix={stat.suffix ?? ''}
                />
              </span>
            </p>
            <p className="mt-2 text-sm font-medium text-ink">{stat.label}</p>
            <p className="mt-0.5 text-xs text-ink-faint">{stat.hint}</p>
          </GlassCard>
        </motion.li>
      ))}
    </motion.ul>
  )
}

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title="Building software that ships, scales and"
        highlight="solves real problems."
        lede="A quick look at where I study, what I work on, and the numbers behind it."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        {/* Narrative */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="space-y-5"
        >
          {about.paragraphs.map((paragraph) => (
            <motion.p
              key={paragraph.slice(0, 32)}
              variants={fadeUp}
              className="text-base leading-relaxed text-pretty text-ink-muted"
            >
              {paragraph}
            </motion.p>
          ))}

          <motion.div variants={fadeUp} className="flex flex-wrap gap-2 pt-2">
            {['Full Stack Development', 'Generative AI', 'Data Structures & Algorithms'].map(
              (interest) => (
                <span
                  key={interest}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white/[0.04] px-3 py-1.5 text-xs text-ink-muted"
                >
                  <Sparkles size={12} className="text-accent-soft" aria-hidden="true" />
                  {interest}
                </span>
              ),
            )}
          </motion.div>
        </motion.div>

        {/* Education card */}
        <Reveal variants={slideInRight}>
          <GlassCard glow="var(--color-violet)" className="h-full p-6">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-accent/25 to-violet/25 text-accent-soft ring-1 ring-hairline">
                <GraduationCap size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-ink-faint uppercase">
                  Education
                </p>
                <h3 className="mt-1.5 text-base leading-snug font-semibold text-ink">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">{education.school}</p>
                <p className="mt-0.5 font-mono text-xs text-ink-faint">
                  {education.period} · {education.score}
                </p>
              </div>
            </div>

            <dl className="mt-6 space-y-3 border-t border-hairline pt-5">
              {about.highlights.map((item) => (
                <div key={item.label} className="flex items-baseline justify-between gap-4">
                  <dt className="shrink-0 font-mono text-[0.6875rem] tracking-wider text-ink-faint uppercase">
                    {item.label}
                  </dt>
                  <dd className="text-right text-sm text-ink-muted">{item.value}</dd>
                </div>
              ))}
            </dl>
          </GlassCard>
        </Reveal>
      </div>

      <div className="mt-12">
        <StatsGrid />
      </div>
    </Section>
  )
}
