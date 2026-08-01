import { motion } from 'framer-motion'
import { Boxes, Braces, Brain, Cpu, Layout, Server } from 'lucide-react'
import { skillGroups } from '../../data/portfolio'
import { fadeUp, stagger, viewport } from '../../lib/motion'
import GlassCard from '../ui/GlassCard'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import SkillBar from '../ui/SkillBar'

const ICONS = {
  languages: Braces,
  frontend: Layout,
  backend: Server,
  ai: Brain,
  core: Cpu,
}

const ACCENTS = {
  sky: 'var(--color-sky)',
  accent: 'var(--color-accent)',
  teal: 'var(--color-teal)',
  violet: 'var(--color-violet)',
}

/** Flat marquee of the whole stack, used as a footer strip for the section. */
function StackMarquee() {
  const all = skillGroups.flatMap((group) => group.skills.map((skill) => skill.name))
  const doubled = [...all, ...all]

  return (
    <div
      className="relative mt-12 overflow-hidden py-2"
      style={{
        maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
      }}
    >
      <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
        {doubled.map((name, index) => (
          <span
            key={`${name}-${index}`}
            className="rounded-lg border border-hairline bg-white/[0.03] px-3.5 py-2 font-mono text-xs whitespace-nowrap text-ink-muted"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="The stack I reach for, and how"
        highlight="deep I go."
        lede="Grouped by layer, with an honest read on where I am strongest. Percentages reflect day-to-day comfort, not certificates."
      />

      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skillGroups.map((group) => {
          const Icon = ICONS[group.id] ?? Boxes
          const accent = ACCENTS[group.accent] ?? ACCENTS.accent

          return (
            <motion.div key={group.id} variants={fadeUp} className="h-full">
              <GlassCard glow={accent} className="h-full p-6">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-xl ring-1 ring-hairline"
                    style={{
                      background: `color-mix(in oklab, ${accent} 16%, transparent)`,
                      color: accent,
                    }}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink">{group.title}</h3>
                    <p className="font-mono text-[0.625rem] tracking-wider text-ink-faint uppercase">
                      {group.skills.length} skills
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[0.8125rem] leading-relaxed text-ink-muted">
                  {group.blurb}
                </p>

                <ul className="mt-6 space-y-4">
                  {group.skills.map((skill, index) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      accent={accent}
                      index={index}
                    />
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          )
        })}
      </motion.div>

      <StackMarquee />
    </Section>
  )
}
