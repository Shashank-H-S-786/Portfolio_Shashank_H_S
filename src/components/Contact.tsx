git init'use client';

import { useRef, useState, type FormEvent } from 'react';
import { Copy, Check, MapPin, Phone, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { contactInfo } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

// ─── CopyEmailButton ───────────────────────────────────────────────────────────

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard API unavailable */
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address to clipboard"
        className="inline-flex min-h-[32px] items-center gap-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
      >
        {copied ? (
          <>
            <Check size={12} className="text-[var(--success)]" />
            <span className="text-[var(--success)]">Copied</span>
          </>
        ) : (
          <>
            <Copy size={12} />
            <span>Copy</span>
          </>
        )}
      </button>
      {/* Announced to screen readers */}
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {copied ? 'Email address copied to clipboard.' : ''}
      </span>
    </>
  );
}

// ─── ContactForm ───────────────────────────────────────────────────────────────

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(name: string, email: string, message: string): FieldErrors {
  const errs: FieldErrors = {};
  if (name.trim().length < 2) errs.name = 'Name must be at least 2 characters.';
  if (name.trim().length > 100) errs.name = 'Name must be 100 characters or fewer.';
  if (!EMAIL_RE.test(email.trim())) errs.email = 'Enter a valid email address.';
  if (message.trim().length < 10) errs.message = 'Message must be at least 10 characters.';
  if (message.trim().length > 2000) errs.message = 'Message must be 2000 characters or fewer.';
  return errs;
}

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  function clearError(field: keyof FieldErrors) {
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);

    // Honeypot — silent success for bots
    if (honeypot.trim()) {
      setStatus({ type: 'success', text: 'Message sent.' });
      return;
    }

    const errs = validate(name, email, message);
    setErrors(errs);

    if (errs.name) { nameRef.current?.focus(); return; }
    if (errs.email) { emailRef.current?.focus(); return; }
    if (errs.message) { messageRef.current?.focus(); return; }

    setSubmitting(true);
    try {
      // NEXT_PUBLIC_FORMSPREE_URL is set in .env.local (see .env.example)
      const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_URL;
      if (!endpoint) {
        // Dev fallback: log and show success so the form is testable locally
        console.info('[Contact Form]', { name, email, messageLength: message.length });
        setStatus({ type: 'success', text: 'Message received. (Formspree not configured — set NEXT_PUBLIC_FORMSPREE_URL in .env.local)' });
        setName(''); setEmail(''); setMessage('');
        return;
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      });

      if (res.ok) {
        setName(''); setEmail(''); setMessage('');
        setStatus({ type: 'success', text: "Thanks — I'll get back to you soon." });
      } else {
        setStatus({ type: 'error', text: 'Something went wrong. Please email directly.' });
      }
    } catch {
      setStatus({ type: 'error', text: 'Network error. Please email directly.' });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = 'form-input';
  const labelClass = 'block text-sm font-medium text-[var(--text-primary)]';
  const errorClass = 'mt-1 text-xs text-[var(--error)]';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="form-heading"
      className="surface-card rounded-xl p-5 sm:p-6"
    >
      <h3 id="form-heading" className="font-heading text-base font-semibold text-[var(--text-primary)]">
        Send a message
      </h3>

      {/* Honeypot — hidden from humans */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="hp-website">Website</label>
        <input
          id="hp-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-5 space-y-4">

        {/* Name */}
        <div>
          <label htmlFor="f-name" className={labelClass}>
            Name <span aria-hidden="true" className="text-[var(--accent)]">*</span>
          </label>
          <input
            ref={nameRef}
            id="f-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            placeholder="Your name"
            onChange={(e) => { setName(e.target.value); clearError('name'); }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'f-name-err' : undefined}
            className={`mt-1.5 ${inputClass}`}
          />
          {errors.name && <p id="f-name-err" className={errorClass}>{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="f-email" className={labelClass}>
            Email <span aria-hidden="true" className="text-[var(--accent)]">*</span>
          </label>
          <input
            ref={emailRef}
            id="f-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            placeholder="you@example.com"
            onChange={(e) => { setEmail(e.target.value); clearError('email'); }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'f-email-err' : undefined}
            className={`mt-1.5 ${inputClass}`}
          />
          {errors.email && <p id="f-email-err" className={errorClass}>{errors.email}</p>}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="f-message" className={labelClass}>
            Message <span aria-hidden="true" className="text-[var(--accent)]">*</span>
          </label>
          <textarea
            ref={messageRef}
            id="f-message"
            name="message"
            rows={4}
            required
            value={message}
            placeholder="Tell me about the role, project or collaboration…"
            onChange={(e) => { setMessage(e.target.value); clearError('message'); }}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'f-message-err' : undefined}
            className={`mt-1.5 ${inputClass} min-h-[120px] resize-y`}
          />
          {errors.message && <p id="f-message-err" className={errorClass}>{errors.message}</p>}
        </div>

        {/* Submit */}
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--accent)] px-6 py-2.5 font-heading text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-88 disabled:cursor-not-allowed disabled:opacity-55"
          >
            {submitting ? 'Sending…' : 'Send message'}
          </button>
        </div>

        {/* Status */}
        {status && (
          <div
            role="status"
            aria-live="polite"
            className={[
              'rounded-lg border px-4 py-3 text-sm',
              status.type === 'success'
                ? 'border-[var(--success)]/30 bg-[var(--success)]/8 text-[var(--success)]'
                : 'border-[var(--error)]/30 bg-[var(--error)]/8 text-[var(--error)]',
            ].join(' ')}
          >
            {status.text}
          </div>
        )}
      </div>
    </form>
  );
}

// ─── Contact section ───────────────────────────────────────────────────────────

export function Contact() {
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">

        <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
          05 / Contact
        </p>
        <h2
          id="contact-heading"
          className="mt-2 font-heading text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
        >
          Get in touch
        </h2>

        <div
          ref={revealRef}
          className="reveal mt-12 grid gap-6 lg:grid-cols-12"
        >

          {/* Info panel */}
          <div className="lg:col-span-5">
            <div className="surface-card rounded-xl p-5">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                Direct details
              </h3>

              <ul className="mt-5 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">Location</p>
                    <p className="mt-0.5 text-[var(--text-primary)]">{contactInfo.location}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone size={15} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">Phone</p>
                    <a
                      href={contactInfo.phoneHref}
                      className="mt-0.5 inline-block text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail size={15} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">Email</p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="break-all text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        {contactInfo.email}
                      </a>
                      <CopyEmailButton email={contactInfo.email} />
                    </div>
                  </div>
                </li>
              </ul>

              {/* Social links */}
              <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-5">
                <a
                  href={contactInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                >
                  <GitHubIcon size={15} />
                  GitHub
                </a>
                <a
                  href={contactInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                >
                  <LinkedInIcon size={15} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
