import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Contact() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [detail, setDetail] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setDetail('')
    const { error } = await supabase
      .from('contact_inquiries')
      .insert({ email, message })
    if (error) {
      setStatus('error')
      setDetail(error.message)
    } else {
      setStatus('done')
      setDetail('Thanks — we’ll be in touch.')
      setEmail('')
      setMessage('')
    }
  }

  return (
    <>
      <h1 className="section-title">Contact</h1>
      <p className="section-sub">
        Email us directly at{' '}
        <a href="mailto:netzro@gmail.com">netzro@gmail.com</a>, or send a note
        below.
      </p>

      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="email">Your email</label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help your business run on autopilot?"
        />

        <button type="submit" className="btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>

        {status === 'done' && <p className="status done">{detail}</p>}
        {status === 'error' && <p className="status error">Error: {detail}</p>}
      </form>
    </>
  )
}
