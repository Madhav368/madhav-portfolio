/** Small pill used for tech stacks and category labels. */
export default function Tag({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-hairline bg-white/[0.04] px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-ink-muted transition-colors duration-200 group-hover:border-hairline-strong group-hover:text-ink ${className}`}
    >
      {children}
    </span>
  )
}
