import { navLinks, profile } from '../../data/portfolio'
import SocialLinks from '../ui/SocialLinks'

export default function Footer() {
  const year = new Date().getFullYear()

  const goTo = (event, id) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="relative border-t border-hairline">
      <div className="shell py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl glass">
                <span className="text-gradient text-sm font-bold tracking-tight">MA</span>
              </span>
              <span className="text-sm font-semibold text-ink">{profile.name}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Full-stack engineer in training at NSUT, building MERN and GenAI products.
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              <span className="text-teal">●</span> {profile.availability}
            </p>
            <div className="mt-5">
              <SocialLinks size={16} />
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-ink-faint uppercase">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => goTo(event, link.id)}
                    className="text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-hairline pt-6 sm:flex-row">
          <p className="text-xs text-ink-faint">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="text-xs text-ink-faint">
            Made with{' '}
            <span className="text-ink-muted">React</span> +{' '}
            <span className="text-ink-muted">Tailwind</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
