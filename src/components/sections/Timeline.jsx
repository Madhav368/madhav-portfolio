import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { timeline } from '../../data/portfolio'
import { fadeUp, stagger, viewport } from '../../lib/motion'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'

const TAG_COLORS = {
  Education: 'text-sky',
  Mentorship: 'text-teal',
  Leadership: 'text-accent-soft',
  Project: 'text-violet',
}

export default function Timeline() {
  const trackRef = useRef(null)

  // The vertical rail fills in as the section scrolls past.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 60%'],
  })
  const railHeight = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '100%']), {
    stiffness: 90,
    damping: 24,
  })

  return (
    <Section id="timeline">
      <SectionHeading
        eyebrow="Timeline"
        title="How the last three years actually"
        highlight="unfolded."
        lede="Education, mentorship, leadership and shipped products, in order."
      />

      <div ref={trackRef} className="relative mt-12 pl-8 sm:pl-0">
        {/* Rail — left on mobile, centred on desktop */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-px bg-hairline sm:left-1/2 sm:-translate-x-1/2"
        >
          <motion.div
            style={{ height: railHeight }}
            className="w-px bg-linear-to-b from-sky via-accent to-violet"
          />
        </div>

        <motion.ol
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="space-y-8"
        >
          {timeline.map((entry, index) => {
            const left = index % 2 === 0
            return (
              <motion.li
                key={`${entry.year}-${entry.title}`}
                variants={fadeUp}
                className="relative sm:grid sm:grid-cols-2 sm:gap-12"
              >
                {/* Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-5 -left-8 grid h-[15px] w-[15px] place-items-center sm:left-1/2 sm:-translate-x-1/2"
                >
                  <span className="absolute h-[15px] w-[15px] rounded-full bg-accent/25 blur-[2px]" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-linear-to-br from-sky to-violet ring-4 ring-canvas" />
                </span>

                <div
                  className={
                    left
                      ? 'sm:col-start-1 sm:pr-2 sm:text-right'
                      : 'sm:col-start-2 sm:row-start-1 sm:pl-2'
                  }
                >
                  <div className="group rounded-2xl glass p-5 transition-colors duration-300 hover:border-hairline-strong">
                    <div
                      className={`flex items-center gap-3 ${left ? 'sm:justify-end' : ''}`}
                    >
                      <span className="font-mono text-xs font-medium text-ink">{entry.year}</span>
                      <span
                        className={`font-mono text-[0.625rem] tracking-[0.16em] uppercase ${
                          TAG_COLORS[entry.tag] ?? 'text-ink-faint'
                        }`}
                      >
                        {entry.tag}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold tracking-tight text-ink">
                      {entry.title}
                    </h3>
                    <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-muted">
                      {entry.description}
                    </p>
                  </div>
                </div>
              </motion.li>
            )
          })}
        </motion.ol>
      </div>
    </Section>
  )
}
