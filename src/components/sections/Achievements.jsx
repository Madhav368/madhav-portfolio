import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Rocket, Target, Trophy } from 'lucide-react'
import { achievements } from '../../data/portfolio'
import { fadeUp, scaleIn, stagger, viewport } from '../../lib/motion'
import GlassCard from '../ui/GlassCard'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'

const ICONS = { code: Code2, target: Target, trophy: Trophy, rocket: Rocket }

export default function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading
        eyebrow="Achievements"
        title="Results that came from consistency, not"
        highlight="luck."
        lede="Competitive exams, daily problem solving and shipped software — the receipts behind the résumé."
      />

      <motion.ul
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {achievements.map((item) => {
          const Icon = ICONS[item.icon] ?? Trophy
          const Wrapper = item.href ? 'a' : 'div'

          return (
            <motion.li key={item.id} variants={scaleIn} className="h-full">
              <GlassCard className="h-full">
                <Wrapper
                  {...(item.href
                    ? { href: item.href, target: '_blank', rel: 'noreferrer noopener' }
                    : {})}
                  className="flex h-full flex-col p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-linear-to-br from-accent/22 to-violet/22 text-accent-soft ring-1 ring-hairline transition-transform duration-300 group-hover:scale-110">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    {item.href && (
                      <ArrowUpRight
                        size={16}
                        className="text-ink-faint opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <p className="text-gradient mt-5 text-2xl font-semibold tracking-tight">
                    {item.metric}
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </Wrapper>
              </GlassCard>
            </motion.li>
          )
        })}
      </motion.ul>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mt-8 text-center text-sm text-ink-faint"
      >
        Numbers verified on LeetCode and the official JEE Main scorecard.
      </motion.p>
    </Section>
  )
}
