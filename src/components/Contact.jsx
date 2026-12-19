import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { api } from '../lib/api.js';
import Reveal from './Reveal.jsx';
import { useTheme } from '../lib/theme.js';
import StarBorder from './reactbits/StarBorder.jsx';

export default function Contact({ profile, index }) {
  const { theme, colors } = useTheme();
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      await api('/contact', { method: 'POST', body: form });
      setStatus('sent');
      setForm({ name: '', email: '', message: '', website: '' });
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 py-24 sm:py-32">
      <Reveal className="mx-auto max-w-xl text-center">
        <p className="font-mono text-sm text-accent">{index}. What&apos;s next?</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">Get in touch</h2>
        <p className="mt-5 leading-relaxed">
          Have an opportunity, a project idea, or just want to say hi? My inbox is always open.
          {profile.email && (
            <>
              {' '}
              You can also email me at{' '}
              <a href={`mailto:${profile.email}`} className="link-accent">
                {profile.email}
              </a>
              .
            </>
          )}
        </p>
      </Reveal>

      <Reveal delay={100} className="mx-auto mt-12 max-w-xl">
        {status === 'sent' ? (
          <div className="card flex flex-col items-center gap-3 p-10 text-center">
            <CheckCircle2 className="size-10 text-accent" />
            <p className="text-lg font-medium text-zinc-100">Message sent!</p>
            <p className="text-sm">Thanks for reaching out — I&apos;ll get back to you soon.</p>
            <button type="button" className="btn-ghost mt-2" onClick={() => setStatus('idle')}>
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="label">Name</label>
                <input id="c-name" name="name" required maxLength={100} value={form.name} onChange={update} className="input" />
              </div>
              <div>
                <label htmlFor="c-email" className="label">Email</label>
                <input id="c-email" name="email" type="email" required value={form.email} onChange={update} className="input" />
              </div>
            </div>
            <div>
              <label htmlFor="c-message" className="label">Message</label>
              <textarea
                id="c-message"
                name="message"
                required
                rows={5}
                maxLength={5000}
                value={form.message}
                onChange={update}
                className="input resize-y"
              />
            </div>
            {/* Honeypot — hidden from humans, bots fill it in */}
            <div className="hidden" aria-hidden>
              <label htmlFor="c-website">Website</label>
              <input id="c-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} />
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <StarBorder type="submit" theme={theme} color={colors.accent} radius={10} className="w-full text-sm" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : (<>Send message <Send className="size-4" /></>)}
            </StarBorder>
          </form>
        )}
      </Reveal>
    </section>
  );
}
