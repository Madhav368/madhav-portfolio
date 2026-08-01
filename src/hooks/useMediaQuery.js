import { useEffect, useState } from 'react'

/**
 * Subscribes to a CSS media query from JS.
 * Used to disable pointer-driven effects on touch devices where they cost
 * battery and buy nothing.
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  )

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = (event) => setMatches(event.matches)
    setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

/** True when the visitor has asked the OS to minimise animation. */
export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

/** True for real mouse/trackpad pointers (excludes touch). */
export function useHasFinePointer() {
  return useMediaQuery('(hover: hover) and (pointer: fine)')
}
