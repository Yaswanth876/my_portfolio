import { useState } from 'react'

import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react'

const {
  VITE_EMAILJS_SERVICE_ID: service,
  VITE_EMAILJS_TEMPLATE_ID: template,
  VITE_EMAILJS_PUBLIC_KEY: publicKey,
} = import.meta.env
const messages = {
  sending: 'Sending...',
  sent: 'Thanks, your message was sent.',
  error: 'Unable to send. Please email me directly.',
  invalid: 'Enter your name, a valid email and a message.',
  unavailable: 'The form is unavailable. Please email me directly.',
}
export default function Contact() {
  const [status, setStatus] = useState('')
  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (status === 'sending' || data.get('website')) return
    if (
      !form.reportValidity() ||
      !data.get('name').trim() ||
      !data.get('message').trim()
    ) {
      setStatus('invalid')
      return
    }
    if (!service || !template || !publicKey) {
      setStatus('unavailable')
      return
    }
    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(
        service,
        template,
        {
          name: data.get('name').trim(),
          email: data.get('email').trim(),
          message: data.get('message').trim(),
        },
        { publicKey },
      )
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }
  return (
    <section
      tabIndex={-1}
      aria-labelledby="contact-title"
      id="contact"
      className="section page-container"
    >
      <div className="contact-panel">
        <div>
          <p className="section-label">07 / Contact</p>
          <h2 id="contact-title" className="section-title">
            Get in touch
          </h2>
          <p className="section-copy">
            I am open to internships, full-time roles and freelance projects.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <a
              className="text-link contact-email"
              href="mailto:vsyaswanth008@gmail.com"
            >
              <Mail size={15} />
              vsyaswanth008@gmail.com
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
              github.com/yaswanth876 <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <form noValidate onSubmit={submit} className="flex flex-col gap-5">
          <label hidden>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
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
            {status === 'sending' ? 'Sending...' : 'Send message'}{' '}
            <Send size={15} />
          </button>
          <p className="form-status" role="status" aria-live="polite">
            {messages[status]}
          </p>
        </form>
      </div>
    </section>
  )
}
