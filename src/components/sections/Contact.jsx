import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, Check, Copy, Download, Loader2, Send } from 'lucide-react'
import { contactEndpoint, profile } from '../../data/portfolio'
import { EASE, fadeUp, slideInLeft, stagger, viewport } from '../../lib/motion'
import Button from '../ui/Button'
import GlassCard from '../ui/GlassCard'
import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import SocialLinks from '../ui/SocialLinks'
import { socials } from '../../data/socials'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const FIELD_CLASS =
  'w-full rounded-xl border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-faint transition-colors duration-200 outline-none focus:border-accent/60 focus:bg-white/[0.05]'

/** Copies the email address and confirms inline. */
function CopyEmail() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard blocked (insecure context / permissions) — the mailto link
      // beside this button still works, so fail quietly.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-faint transition-colors hover:text-ink"
      aria-label="Copy email address"
    >
      {copied ? <Check size={13} className="text-teal" /> : <Copy size={13} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const update = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (values.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!EMAIL_PATTERN.test(values.email)) next.email = 'Please enter a valid email address.'
    if (values.message.trim().length < 10) next.message = 'A little more detail, please.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  /** Last-resort delivery path when no form endpoint is configured. */
  const openMailClient = () => {
    const subject = encodeURIComponent(values.subject || `Portfolio enquiry from ${values.name}`)
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setStatus('sending')

    if (!contactEndpoint) {
      openMailClient()
      setStatus('sent')
      return
    }

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!response.ok) throw new Error(`Form endpoint returned ${response.status}`)
      setStatus('sent')
      setValues({ name: '', email: '', subject: '', message: '' })
    } catch {
      // Never lose the message: fall back to the visitor's mail client.
      openMailClient()
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-ink-muted">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update('name')}
            placeholder="Ada Lovelace"
            aria-invalid={Boolean(errors.name)}
            className={FIELD_CLASS}
          />
          {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-ink-muted">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update('email')}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            className={FIELD_CLASS}
          />
          {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-ink-muted">
          Subject <span className="text-ink-faint">(optional)</span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={update('subject')}
          placeholder="SDE Internship — Summer 2026"
          className={FIELD_CLASS}
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-ink-muted">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={update('message')}
          placeholder="Tell me about the role, the team and what you are building."
          aria-invalid={Boolean(errors.message)}
          className={`${FIELD_CLASS} resize-y`}
        />
        {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Button
          type="submit"
          size="lg"
          icon={status === 'sending' ? Loader2 : Send}
          disabled={status === 'sending'}
          className={status === 'sending' ? 'opacity-80 [&_svg]:animate-spin' : ''}
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </Button>

        <AnimatePresence mode="wait">
          {status === 'sent' && (
            <motion.p
              key="sent"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="flex items-center gap-1.5 text-sm text-teal"
            >
              <Check size={15} /> Thanks — I will reply within a day.
            </motion.p>
          )}
          {status === 'error' && (
            <motion.p
              key="error"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="flex items-center gap-1.5 text-sm text-amber-400"
            >
              <AlertCircle size={15} /> Opened your mail client instead.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}

export default function Contact() {
  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Hiring for an SDE internship? Let's"
        highlight="talk."
        lede="I read every message. Recruiters, engineers and fellow students are all welcome — expect a reply within a day."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Channels */}
        <Reveal variants={slideInLeft}>
          <GlassCard glow="var(--color-sky)" className="h-full p-6 sm:p-7">
            <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-ink-faint uppercase">
              Direct channels
            </p>

            <div className="mt-5 rounded-xl border border-hairline bg-white/[0.03] p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-ink-faint">Email</span>
                <CopyEmail />
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1 block truncate text-sm font-medium text-ink transition-colors hover:text-accent-soft"
              >
                {profile.email}
              </a>
            </div>

            <motion.ul
              variants={stagger(0.07)}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-4 space-y-2.5"
            >
              {socials
                .filter((social) => social.id !== 'email')
                .map(({ id, label, href, Icon }) => (
                  <motion.li key={id} variants={fadeUp}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center gap-3 rounded-xl border border-hairline bg-white/[0.02] px-4 py-3 transition-colors duration-200 hover:border-hairline-strong hover:bg-white/[0.05]"
                    >
                      <Icon size={16} className="text-ink-muted group-hover:text-ink" />
                      <span className="text-sm text-ink-muted group-hover:text-ink">{label}</span>
                      <span className="ml-auto font-mono text-[0.625rem] text-ink-faint">
                        {new URL(href).hostname.replace('www.', '')}
                      </span>
                    </a>
                  </motion.li>
                ))}
            </motion.ul>

            <div className="mt-6 border-t border-hairline pt-6">
              <Button href={profile.resume} download icon={Download} className="w-full">
                Download Resume
              </Button>
              <p className="mt-3 text-center text-xs text-ink-faint">
                PDF · one page · updated for the 2026 cycle
              </p>
            </div>

            <div className="mt-6 flex items-center justify-center">
              <SocialLinks size={16} />
            </div>
          </GlassCard>
        </Reveal>

        {/* Form */}
        <Reveal delay={0.1}>
          <GlassCard interactive={false} className="h-full p-6 sm:p-7">
            <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-ink-faint uppercase">
              Send a message
            </p>
            <div className="mt-5">
              <ContactForm />
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  )
}
