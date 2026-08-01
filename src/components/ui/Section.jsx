/**
 * Standard section shell: consistent vertical rhythm, anchor id and an
 * optional hairline divider at the top edge.
 */
export default function Section({ id, children, className = '', divider = true }) {
  return (
    <section id={id} className={`relative py-20 sm:py-24 lg:py-28 ${className}`}>
      {divider && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px rule-gradient" />}
      <div className="shell">{children}</div>
    </section>
  )
}
