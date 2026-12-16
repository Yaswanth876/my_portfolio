import { useRef, useState } from 'react'

import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react'

const SERVICE_ID = 'YOUR_SERVICE_ID',
  TEMPLATE_ID = 'YOUR_TEMPLATE_ID',
  PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

export default function Contact() {
  const ref = useRef()
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('vsyaswanth008@gmail.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }
  const submit = (e) => {
    e.preventDefault()
    setStatus('sending')
    import('@emailjs/browser')
      .then(({ default: emailjs }) =>
        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, ref.current, {
          publicKey: PUBLIC_KEY,
        }),
      )
      .then(() => {
        setStatus('sent')
        ref.current.reset()
      })
      .catch(() => setStatus('error'))
  }
  return (
    <section
      aria-labelledby="contact-title"
      id="contact"
      className="section page-container"
    >
      <div className="contact-panel">
        <div>
          <p className="section-label">07 / Contact</p>
          <h2 id="contact-title" className="section-title">
            Let’s build something thoughtful.
          </h2>
          <p className="section-copy">
            I’m open to internships, full-time roles, freelance projects, and
            conversations around interesting software problems.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <a
              onClick={copyEmail}
              className="text-link contact-email"
              href="mailto:vsyaswanth008@gmail.com"
            >
              <Mail size={15} />
              {copied ? 'Email copied' : 'vsyaswanth008@gmail.com'}{' '}
              <span className="copy-hint">{copied ? '✓' : 'Copy'}</span>
            </a>
            <a
              className="text-link"
              href="https://linkedin.com/in/yaswanthv876"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={15} />
              linkedin.com/in/yaswanthv876 <ArrowUpRight size={14} />
            </a>
            <a
              className="text-link"
              href="https://github.com/yaswanth876"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={15} />
              github.com/yaswanthv876 <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <form ref={ref} onSubmit={submit} className="flex flex-col gap-5">
          <label className="mono text-xs text-[var(--muted)]">
            NAME
            <input name="name" required placeholder="Your name" />
          </label>
          <label className="mono text-xs text-[var(--muted)]">
            EMAIL
            <input
              name="email"
              type="email"
              required
              placeholder="you@example.com"
            />
          </label>
          <label className="mono text-xs text-[var(--muted)]">
            MESSAGE
            <textarea
              name="message"
              rows="4"
              required
              placeholder="What would you like to discuss?"
            />
          </label>
          <button
            className="btn-primary mt-2 self-start"
            type="submit"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}{' '}
            <Send size={15} />
          </button>
          {status === 'sent' && (
            <p className="form-status success">
              Thanks — your message has been sent.
            </p>
          )}
          {status === 'error' && (
            <p className="form-status error">
              Something went wrong. Please email me directly.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
