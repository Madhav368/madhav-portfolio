/**
 * Fixed, non-interactive backdrop for the whole page:
 *   1. a slow aurora gradient wash
 *   2. three drifting colour blobs (pure CSS keyframes — no JS per frame)
 *   3. a faint blueprint grid, masked so it fades toward the edges
 *   4. a vignette that keeps text contrast high in the centre
 *
 * Everything here is GPU-friendly (transform/opacity only) and sits behind the
 * content at z-index 0 with `pointer-events: none`.
 */
export default function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base wash */}
      <div className="absolute inset-0 bg-canvas" />

      {/* Aurora — a wide gradient that slowly slides sideways */}
      <div
        className="absolute inset-0 animate-aurora opacity-[0.55]"
        style={{
          backgroundImage:
            'radial-gradient(60% 60% at 15% 10%, rgba(56,189,248,0.16), transparent 60%), radial-gradient(55% 55% at 85% 15%, rgba(168,85,247,0.16), transparent 60%), radial-gradient(70% 60% at 50% 100%, rgba(99,102,241,0.14), transparent 65%)',
          backgroundSize: '180% 180%',
        }}
      />

      {/* Drifting blobs */}
      <div className="absolute -top-40 -left-32 h-[32rem] w-[32rem] animate-blob rounded-full bg-accent/20 blur-[110px]" />
      <div
        className="absolute top-1/3 -right-40 h-[34rem] w-[34rem] animate-blob rounded-full bg-violet/18 blur-[120px]"
        style={{ animationDelay: '-7s' }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[28rem] w-[28rem] animate-blob rounded-full bg-sky/14 blur-[120px]"
        style={{ animationDelay: '-14s' }}
      />

      {/* Blueprint grid, faded out toward the edges */}
      <div
        className="absolute inset-0 bg-grid opacity-60"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 65% at 50% 40%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 65% at 50% 40%, #000 35%, transparent 100%)',
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(5,6,10,0.7)_100%)]" />
    </div>
  )
}
