'use client';

import { Download, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { profileData } from '@/data/portfolio';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** Stagger delays for hero children */
const DELAYS = [0, 100, 200, 350, 500];

function heroStyle(index: number, reduced: boolean): React.CSSProperties {
  if (reduced) return {};
  return {
    animationDelay: `${DELAYS[index] ?? 0}ms`,
  };
}

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8"
    >
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">

        {/* ── Left column: text ── */}
        <div className="lg:col-span-7">

          {/* Badge */}
          <div
            className={reduced ? '' : 'hero-animate'}
            style={heroStyle(0, reduced)}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs text-[var(--accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              PES University · B.Tech CSE (AI &amp; ML)
            </span>
          </div>

          {/* Name */}
          <h1
            id="hero-heading"
            className={[
              'mt-5 font-heading text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl',
              reduced ? '' : 'hero-animate',
            ].join(' ')}
            style={heroStyle(1, reduced)}
          >
            {profileData.fullName}
          </h1>

          {/* Role */}
          <p
            className={[
              'mt-3 font-mono text-sm font-medium text-[var(--accent)] sm:text-base',
              reduced ? '' : 'hero-animate',
            ].join(' ')}
            style={heroStyle(2, reduced)}
          >
            {profileData.role}
          </p>

          {/* Statement */}
          <p
            className={[
              'mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg',
              reduced ? '' : 'hero-animate',
            ].join(' ')}
            style={heroStyle(3, reduced)}
          >
            {profileData.statement}
          </p>

          {/* CTAs */}
          <div
            className={[
              'mt-8 flex flex-wrap gap-3',
              reduced ? '' : 'hero-animate',
            ].join(' ')}
            style={heroStyle(4, reduced)}
          >
            {/* Contact — smooth-scroll */}
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 font-heading text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-88"
            >
              <Mail size={15} />
              Contact Me
            </a>

            {/* Resume */}
            <a
              href={profileData.resumeUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-heading text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <Download size={15} />
              Resume
            </a>

            {/* GitHub */}
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 font-heading text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
            <GitHubIcon size={15} />
              GitHub
            </a>

            {/* LinkedIn */}
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 font-heading text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
            <LinkedInIcon size={15} />
              LinkedIn
            </a>
          </div>
        </div>

        {/* ── Right column: photo ── */}
        <div
          className={[
            'flex justify-center lg:col-span-5 lg:justify-end',
            reduced ? '' : 'hero-animate',
          ].join(' ')}
          style={reduced ? {} : { animationDelay: '300ms' }}
        >
          <div className="relative">
            {/* Soft glow behind photo — decorative only */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -m-6 rounded-full"
              style={{
                background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)',
                filter: 'blur(24px)',
              }}
            />

            {/* Circular photo */}
            <div className="relative h-52 w-52 overflow-hidden rounded-full border border-[var(--accent-border)] sm:h-64 sm:w-64 lg:h-72 lg:w-72">
              {/* TODO: Replace with /public/profile.jpg */}
              <img
                src={profileData.avatarPath}
                alt={`${profileData.fullName} — profile photo`}
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
