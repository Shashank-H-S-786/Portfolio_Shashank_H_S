'use client';

import { skillGroups } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export function Skills() {
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">

        <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
          03 / Skills
        </p>
        <h2
          id="skills-heading"
          className="mt-2 font-heading text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
        >
          Technical Skills
        </h2>

        <div
          ref={revealRef}
          className="reveal mt-12 grid gap-5 sm:grid-cols-2"
        >
          {skillGroups.map((group) => (
            <div key={group.category} className="surface-card rounded-xl p-5">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                {group.category}
              </h3>
              <ul
                className="mt-4 flex flex-wrap gap-2"
                aria-label={`${group.category} skills`}
              >
                {group.items.map((skill) => (
                  <li key={skill} className="skill-chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
