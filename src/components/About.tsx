'use client';

import { educationData, technicalFocus, experienceData } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export function About() {
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">

        {/* Section label */}
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
          02 / About
        </p>
        <h2
          id="about-heading"
          className="mt-2 font-heading text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
        >
          Background &amp; Experience
        </h2>

        {/* Content */}
        <div
          ref={revealRef}
          className="reveal mt-12 grid gap-6 lg:grid-cols-12"
        >
          {/* Left column: Education + Interests */}
          <div className="flex flex-col gap-5 lg:col-span-5">

            <div className="surface-card rounded-xl p-5">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                Education
              </h3>
              <p className="mt-3 font-heading text-lg font-semibold text-[var(--text-primary)]">
                {educationData.institution}
              </p>
              <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                {educationData.location}
              </p>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {educationData.degree}
              </p>
              <span className="mt-3 inline-block rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]">
                {educationData.period}
              </span>
            </div>

            <div className="surface-card rounded-xl p-5">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                Interests &amp; Goals
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {technicalFocus}
              </p>
            </div>
          </div>

          {/* Right column: Experience */}
          <div className="lg:col-span-7">
            {experienceData.map((item) => (
              <article
                key={`${item.role}-${item.period}`}
                className="surface-card h-full rounded-xl p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                      Research Experience
                    </span>
                    <h3 className="mt-1.5 font-heading text-lg font-semibold text-[var(--text-primary)]">
                      {item.role}
                    </h3>
                  </div>
                  <span className="rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs text-[var(--accent)]">
                    {item.period}
                  </span>
                </div>

                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  {item.organization}
                </p>

                <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3">
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Project
                  </p>
                  <p className="mt-1 font-heading text-base font-semibold text-[var(--text-primary)]">
                    {item.projectTitle}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
