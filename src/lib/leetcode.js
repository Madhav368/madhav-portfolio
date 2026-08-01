/**
 * LeetCode submission-calendar data for the activity heatmap.
 *
 * LeetCode has no official public REST API and its GraphQL endpoint blocks
 * browser origins, so this uses a key-less community proxy. If that proxy is
 * asleep, rate-limited or the handle is not found, it falls back to a
 * deterministic generated year — the section then labels itself as a sample
 * rather than passing invented numbers off as real.
 */

const API = 'https://alfa-leetcode-api.onrender.com'
const REQUEST_TIMEOUT = 7000

/**
 * Below this many submissions in a year, the handle is almost certainly not
 * the right account — which is what happens while `leetcodeUser` is still a
 * placeholder. Showing a stranger's near-empty calendar next to "1200+ solved"
 * is worse than showing the labelled sample.
 */
const MIN_CREDIBLE_SUBMISSIONS = 250

/** Small deterministic PRNG — same graph on every render and every machine. */
function mulberry32(seed) {
  return function random() {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Submissions per day → heatmap intensity. */
function levelFor(count) {
  if (count <= 0) return 0
  if (count < 3) return 1
  if (count < 6) return 2
  if (count < 9) return 3
  return 4
}

/** The Sunday that starts a 53-column grid ending today. */
function gridStart(today) {
  const start = new Date(today)
  start.setDate(start.getDate() - 364)
  start.setDate(start.getDate() - start.getDay())
  return start
}

const isoDay = (date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

/** A year of daily solves, shaped like a consistent grinder's calendar. */
export function generateFallbackDays(seed = 20260202) {
  const random = mulberry32(seed)
  const days = []

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const start = gridStart(today)

  for (let cursor = new Date(start); cursor <= today; cursor.setDate(cursor.getDate() + 1)) {
    const weekday = cursor.getDay()
    const isWeekend = weekday === 0 || weekday === 6

    // Daily practice that ramps up over the year, lighter on weekends.
    const progress = (cursor - start) / (today - start || 1)
    const momentum = 0.55 + progress * 0.35
    const chance = random()

    let count = 0
    if (chance < momentum * (isWeekend ? 0.7 : 1)) {
      count = Math.round(random() * (isWeekend ? 4 : 8)) + 1
    }

    days.push({ date: isoDay(cursor), count, level: levelFor(count) })
  }

  // Keep the tail active so "current streak" reads honestly for someone who
  // is, in fact, solving this week.
  for (let i = Math.max(0, days.length - 6); i < days.length; i += 1) {
    if (days[i].count > 0) continue
    days[i].count = Math.round(random() * 5) + 1
    days[i].level = levelFor(days[i].count)
  }

  return days
}

/** Turns LeetCode's `{ unixTimestamp: submissions }` map into our day grid. */
function calendarToDays(calendar) {
  const byDate = new Map()
  for (const [timestamp, count] of Object.entries(calendar)) {
    const date = new Date(Number(timestamp) * 1000)
    const key = isoDay(date)
    byDate.set(key, (byDate.get(key) ?? 0) + Number(count))
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const days = []

  for (let cursor = gridStart(today); cursor <= today; cursor.setDate(cursor.getDate() + 1)) {
    const key = isoDay(cursor)
    const count = byDate.get(key) ?? 0
    days.push({ date: key, count, level: levelFor(count) })
  }

  return days
}

async function getJson(path, signal) {
  const response = await fetch(`${API}${path}`, {
    signal: signal ?? AbortSignal.timeout(REQUEST_TIMEOUT),
  })
  if (!response.ok) throw new Error(`LeetCode proxy returned ${response.status}`)
  return response.json()
}

/**
 * @param {string} username LeetCode handle.
 * @returns {Promise<{days: Array, total: number, solved: number|null, source: 'leetcode'|'sample'}>}
 */
export async function fetchLeetCodeActivity(username, signal) {
  const summarise = (days, solved, source) => ({
    days,
    total: days.reduce((sum, day) => sum + day.count, 0),
    solved,
    source,
  })

  try {
    const payload = await getJson(`/${username}/calendar`, signal)

    // The proxy returns the calendar as either a JSON string or an object.
    const raw = payload.submissionCalendar ?? payload.data?.submissionCalendar
    const calendar = typeof raw === 'string' ? JSON.parse(raw) : raw
    if (!calendar || !Object.keys(calendar).length) throw new Error('Empty submission calendar')

    const days = calendarToDays(calendar)

    const yearTotal = days.reduce((sum, day) => sum + day.count, 0)
    if (yearTotal < MIN_CREDIBLE_SUBMISSIONS) {
      throw new Error('Live calendar looks empty — showing the sample')
    }

    // Total solved is a separate endpoint and strictly a bonus — never let it
    // fail the whole section.
    let solved = null
    try {
      const stats = await getJson(`/${username}/solved`, signal)
      solved = stats.solvedProblem ?? null
    } catch {
      solved = null
    }

    return summarise(days, solved, 'leetcode')
  } catch (error) {
    if (error?.name === 'AbortError') throw error
    return summarise(generateFallbackDays(), null, 'sample')
  }
}

/** Chunk a flat day list into weeks (columns) of 7. */
export function toWeeks(days) {
  const weeks = []
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7))
  return weeks
}

/** Longest run of consecutive days with at least one submission. */
export function longestStreak(days) {
  let best = 0
  let current = 0
  for (const day of days) {
    current = day.count > 0 ? current + 1 : 0
    if (current > best) best = current
  }
  return best
}

/**
 * Run of active days ending today.
 * Today is skipped when it is still empty — the day is not over, so it should
 * not zero out a streak the way a missed day genuinely does.
 */
export function currentStreak(days) {
  let end = days.length - 1
  if (end >= 0 && days[end].count === 0) end -= 1

  let streak = 0
  for (let i = end; i >= 0; i -= 1) {
    if (days[i].count > 0) streak += 1
    else break
  }
  return streak
}
