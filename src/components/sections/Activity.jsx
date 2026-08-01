import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarCheck, Flame, ListChecks, Zap } from 'lucide-react'
import { profile } from '../../data/portfolio'
import {
  currentStreak,
  fetchLeetCodeActivity,
  longestStreak,
  toWeeks,
} from '../../lib/leetcode'
import { fadeUp, stagger, viewport } from '../../lib/motion'
import { LeetCodeIcon } from '../icons/BrandIcons'
import Button from '../ui/Button'
import GlassCard from '../ui/GlassCard'
import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'

// Level 0-4 → cell colour, in our own palette rather than LeetCode's.
const LEVEL_STYLES = [
  'bg-white/[0.045]',
  'bg-accent/25',
  'bg-accent/45',
  'bg-accent/70',
  'bg-accent-soft',
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatDate(iso) {
  const date = new Date(`${iso}T00:00:00`)
  return `${MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`
}

/** A rolling year of LeetCode submissions, drawn as a contribution heatmap. */
export default function Activity() {
  const [data, setData] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetchLeetCodeActivity(profile.leetcodeUser, controller.signal)
      .then(setData)
      .catch(() => {
        /* Aborted on unmount — nothing to do. */
      })
    return () => controller.abort()
  }, [])

  const weeks = useMemo(() => (data ? toWeeks(data.days) : []), [data])

  // Month labels sit above the first week of each month, but only when there
  // is room for the text — otherwise consecutive labels collide.
  const monthLabels = useMemo(() => {
    let previousMonth = -1
    let lastLabelAt = -3
    return weeks.map((week, index) => {
      const first = week[0]
      if (!first) return null
      const month = new Date(`${first.date}T00:00:00`).getMonth()
      if (month === previousMonth) return null
      previousMonth = month
      if (index - lastLabelAt < 3) return null
      lastLabelAt = index
      return { index, label: MONTHS[month] }
    })
  }, [weeks])

  const stats = useMemo(() => {
    if (!data) return null
    return {
      total: data.total,
      // Falls back to the figure quoted elsewhere on the site when the live
      // "total solved" endpoint is unavailable.
      solved: data.solved ?? '1200+',
      longest: longestStreak(data.days),
      current: currentStreak(data.days),
    }
  }, [data])

  return (
    <Section id="activity">
      <SectionHeading
        eyebrow="Activity"
        title="I solve problems most days, and the calendar"
        highlight="shows it."
        lede="A rolling year of LeetCode submissions. Consistency compounds — this is the habit that took me past 1200 problems across arrays, graphs and dynamic programming."
      />

      <Reveal className="mt-12">
        <GlassCard interactive={false} className="p-6 sm:p-7">
          {/* Header row */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.05] text-ink ring-1 ring-hairline">
                <LeetCodeIcon size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">@{profile.leetcodeUser}</p>
                <p className="font-mono text-[0.6875rem] text-ink-faint">
                  {data
                    ? data.source === 'leetcode'
                      ? 'Live from the LeetCode submission calendar'
                      : 'Representative sample — live data unavailable'
                    : 'Loading activity…'}
                </p>
              </div>
            </div>

            <Button
              href={profile.leetcode}
              external
              variant="secondary"
              size="sm"
              icon={LeetCodeIcon}
            >
              View profile
            </Button>
          </div>

          {/* Heatmap */}
          <div className="mt-7 overflow-x-auto pb-2">
            <div className="min-w-[720px]">
              {/* Month scale */}
              <div className="mb-1.5 flex gap-[3px] pl-[26px]">
                {monthLabels.map((label, index) => (
                  <span
                    key={index}
                    className="w-[11px] shrink-0 overflow-visible font-mono text-[0.5625rem] whitespace-nowrap text-ink-faint"
                  >
                    {label?.label ?? ''}
                  </span>
                ))}
              </div>

              <div className="flex gap-[3px]">
                {/* Weekday scale */}
                <div className="mr-1 flex w-[22px] shrink-0 flex-col gap-[3px]">
                  {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((day, index) => (
                    <span
                      key={index}
                      className="h-[11px] font-mono text-[0.5625rem] leading-[11px] text-ink-faint"
                    >
                      {day}
                    </span>
                  ))}
                </div>

                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="flex flex-col gap-[3px]">
                    {week.map((day) => (
                      <motion.span
                        key={day.date}
                        title={`${day.count} submission${day.count === 1 ? '' : 's'} on ${formatDate(day.date)}`}
                        initial={{ opacity: 0, scale: 0.4 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.3,
                          // Sweep left-to-right across the calendar.
                          delay: Math.min(weekIndex * 0.012, 0.7),
                        }}
                        className={`h-[11px] w-[11px] rounded-[2px] ring-1 ring-white/[0.04] transition-transform duration-150 hover:scale-[1.35] ${
                          LEVEL_STYLES[day.level] ?? LEVEL_STYLES[0]
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="mt-3 flex items-center justify-end gap-1.5 pr-1">
                <span className="font-mono text-[0.5625rem] text-ink-faint">Less</span>
                {LEVEL_STYLES.map((style, index) => (
                  <span
                    key={index}
                    className={`h-[11px] w-[11px] rounded-[2px] ring-1 ring-white/[0.04] ${style}`}
                  />
                ))}
                <span className="font-mono text-[0.5625rem] text-ink-faint">More</span>
              </div>
            </div>
          </div>

          {/* Summary strip */}
          {stats && (
            <motion.dl
              variants={stagger(0.07)}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-6 grid grid-cols-2 gap-3 border-t border-hairline pt-6 sm:grid-cols-4"
            >
              {[
                { icon: ListChecks, label: 'Problems solved', value: stats.solved },
                { icon: Zap, label: 'Submissions (1y)', value: stats.total },
                { icon: Flame, label: 'Longest streak', value: `${stats.longest}d` },
                { icon: CalendarCheck, label: 'Current streak', value: `${stats.current}d` },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  className="rounded-xl border border-hairline bg-white/[0.03] p-4"
                >
                  <dt className="flex items-center gap-1.5 font-mono text-[0.625rem] tracking-wider text-ink-faint uppercase">
                    <item.icon size={12} aria-hidden="true" />
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-xl font-semibold tracking-tight text-ink tabular-nums">
                    {item.value}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>
          )}
        </GlassCard>
      </Reveal>
    </Section>
  )
}
