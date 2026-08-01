import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, ExternalLink, Server } from 'lucide-react'
import { projects } from '../../data/portfolio'
import { fadeUp, stagger, viewport } from '../../lib/motion'
import { GithubIcon } from '../icons/BrandIcons'
import Button from '../ui/Button'
import GlassCard from '../ui/GlassCard'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Tag from '../ui/Tag'

const ACCENTS = {
  sky: 'var(--color-sky)',
  violet: 'var(--color-violet)',
  accent: 'var(--color-accent)',
}

/**
 * Full-width project card.
 * Alternates the visual panel left/right on large screens so a two-project
 * list still reads as a designed page rather than a stack.
 */
function ProjectCard({ project, index }) {
  const accent = ACCENTS[project.accent] ?? ACCENTS.accent
  const flipped = index % 2 === 1

  return (
    <motion.article variants={fadeUp}>
      <GlassCard glow={accent} className="p-6 sm:p-8">
        <div
          className={`grid gap-8 lg:grid-cols-2 lg:gap-12 ${flipped ? 'lg:[&>*:first-child]:order-2' : ''}`}
        >
          {/* Detail column */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="font-mono text-[0.6875rem] tracking-[0.18em] uppercase"
                style={{ color: accent }}
              >
                {String(index + 1).padStart(2, '0')} — {project.subtitle}
              </span>
              <span className="font-mono text-[0.6875rem] text-ink-faint">{project.year}</span>
            </div>

            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {project.name}
            </h3>

            <p className="mt-3 text-[0.9375rem] leading-relaxed text-pretty text-ink-muted">
              {project.summary}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li key={tech}>
                  <Tag>{tech}</Tag>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href={project.live} external icon={ExternalLink} size="md">
                Live Demo
              </Button>
              <Button
                href={project.repo}
                external
                variant="secondary"
                icon={GithubIcon}
                iconRight={ArrowUpRight}
                size="md"
              >
                GitHub
              </Button>
            </div>

            <p className="mt-5 flex items-center gap-2 font-mono text-[0.6875rem] text-ink-faint">
              <Server size={12} aria-hidden="true" />
              Deployed on {project.deployment}
            </p>
          </div>

          {/* Feature column */}
          <div className="relative min-w-0 rounded-xl border border-hairline bg-canvas-soft/60 p-5 sm:p-6">
            <span
              aria-hidden="true"
              className="absolute inset-x-6 -top-px h-px"
              style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
            />
            <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-ink-faint uppercase">
              What it does
            </p>
            <ul className="mt-4 space-y-2.5">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-ink-muted">
                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0"
                    style={{ color: accent }}
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </GlassCard>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Things I have designed, built and"
        highlight="shipped."
        lede="Two production applications, each solving a concrete problem end to end — from data model and API design through to deployment."
      />

      <motion.div
        variants={stagger(0.14)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mt-12 space-y-8"
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </motion.div>
    </Section>
  )
}
