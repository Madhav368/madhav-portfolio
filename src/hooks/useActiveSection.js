import { useEffect, useState } from 'react'

/**
 * Scroll-spy: returns the id of the section the reader is currently on.
 *
 * Two details make this reliable here:
 *  1. It watches a thin band near the top of the viewport instead of comparing
 *     intersection ratios — ratios favour short sections, so a tall one can
 *     scroll past without ever "winning".
 *  2. Sections below the fold are lazy-loaded, so it re-attaches as they mount
 *     rather than silently observing only the three that exist at startup.
 *
 * @param {string[]} ids Section ids to watch, in document order.
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const visible = new Set()
    let observer = null

    const handle = (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id)
        else visible.delete(entry.target.id)
      }

      // The last section can be too short to reach the band, so claim it
      // explicitly once the reader is at the bottom of the page.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 140
      if (atBottom) {
        setActive(ids[ids.length - 1])
        return
      }

      // Keep the previous value when the band sits over an unlisted section.
      if (!visible.size) return

      const first = ids.find((id) => visible.has(id))
      if (first) setActive(first)
    }

    /** (Re)binds the observer; returns true once every section exists. */
    const attach = () => {
      const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
      observer?.disconnect()
      observer = new IntersectionObserver(handle, {
        rootMargin: '-25% 0px -70% 0px',
        threshold: 0,
      })
      elements.forEach((element) => observer.observe(element))
      return elements.length === ids.length
    }

    if (attach()) return () => observer?.disconnect()

    const mutations = new MutationObserver(() => {
      if (attach()) mutations.disconnect()
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      mutations.disconnect()
      observer?.disconnect()
    }
  }, [ids])

  return active
}
