import { motion } from 'framer-motion'
import { Briefcase, ChevronRight } from 'lucide-react'
import { experience } from '../../data/portfolio'
import { fadeUp, stagger, viewport } from '../../lib/motion'
import GlassCard from '../ui/GlassCard'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Roles where I owned outcomes, not just"
        highlight="tasks."
        lede="Positions that sharpened how I communicate, coordinate and teach — the parts of engineering that are not code."
      />

      <motion.ol
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mt-12 space-y-5"
      >
        {experience.map((item) => (
          <motion.li key={item.id} variants={fadeUp}>
            <GlassCard className="p-6 sm:p-7">
              <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_1.4fr] sm:gap-10">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-accent/20 to-violet/20 text-accent-soft ring-1 ring-hairline">
                      <Briefcase size={17} aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[0.625rem] tracking-wider text-ink-faint uppercase">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-accent-soft">{item.org}</p>
                  <p className="mt-1 font-mono text-xs text-ink-faint">{item.period}</p>
                </div>

                <ul className="space-y-3 sm:border-l sm:border-hairline sm:pl-8">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-ink-muted"
                    >
                      <ChevronRight
                        size={15}
                        className="mt-1 shrink-0 text-accent-soft"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </motion.li>
        ))}
      </motion.ol>
    </Section>
  )
}
