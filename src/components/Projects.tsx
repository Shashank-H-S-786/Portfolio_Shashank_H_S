'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  projectsData,
  filterTabs,
  type ProjectItem,
  type FilterOption,
} from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// ─── ProjectFilter ─────────────────────────────────────────────────────────────

interface ProjectFilterProps {
  active: FilterOption;
  onChange: (f: FilterOption) => void;
}

export function ProjectFilter({ active, onChange }: ProjectFilterProps) {
  const counts: Record<string, number> = { All: projectsData.length };
  for (const p of projectsData) {
    for (const c of p.categories) {
      counts[c] = (counts[c] ?? 0) + 1;
    }
  }

  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-2"
    >
      {filterTabs.map((tab) => {
        const isActive = tab === active;
        return (
          <button
            key={tab}
            type="button"
            onClick={() => onChange(tab)}
            aria-pressed={isActive}
            className={[
              'inline-flex min-h-[36px] items-center gap-2 rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors',
              isActive
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]',
            ].join(' ')}
          >
            {tab}
            <span className="opacity-60">{counts[tab]}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── ProjectCard ───────────────────────────────────────────────────────────────

interface ProjectCardProps {
  project: ProjectItem;
  animationIndex: number;
  reduced: boolean;
}

export function ProjectCard({ project, animationIndex, reduced }: ProjectCardProps) {
  const { title, number, categoryLabel, description, stack, repoUrl } = project;

  const sharedContent = (
    <>
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {number}
          </span>
          <p className="mt-0.5 font-mono text-xs text-[var(--accent)]">
            {categoryLabel}
          </p>
        </div>
        {repoUrl && (
          <ArrowUpRight
            size={16}
            className="mt-0.5 shrink-0 text-[var(--text-muted)] transition-colors"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Title */}
      <h3 className="mt-3 font-heading text-base font-semibold leading-snug text-[var(--text-primary)] sm:text-lg">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
        {description}
      </p>

      {/* Stack tags */}
      <ul
        className="mt-5 flex flex-wrap gap-1.5"
        aria-label={`${title} tech stack`}
      >
        {stack.map((tech) => (
          <li
            key={tech}
            className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
          >
            {tech}
          </li>
        ))}
      </ul>

      {/* No-repo label */}
      {!repoUrl && (
        <p className="mt-4 font-mono text-[11px] text-[var(--text-muted)]">
          Repository not public
        </p>
      )}
    </>
  );

  const delay = reduced ? undefined : `${animationIndex * 60}ms`;
  const animClass = reduced ? '' : 'card-enter';

  if (repoUrl) {
    return (
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title} on GitHub`}
        className={`project-card ${animClass}`}
        style={delay ? { animationDelay: delay } : undefined}
      >
        {sharedContent}
      </a>
    );
  }

  return (
    <div
      className={`project-card ${animClass}`}
      style={delay ? { animationDelay: delay } : undefined}
      role="article"
      aria-label={title}
    >
      {sharedContent}
    </div>
  );
}

// ─── Projects section ──────────────────────────────────────────────────────────

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [filterKey, setFilterKey] = useState(0);
  const reduced = useReducedMotion();
  const headerRef = useReveal<HTMLDivElement>();
  const prevFilter = useRef<FilterOption>('All');

  const filtered =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.categories.includes(activeFilter));

  const handleFilterChange = (f: FilterOption) => {
    if (f === activeFilter) return;
    prevFilter.current = activeFilter;
    setActiveFilter(f);
    setFilterKey((k) => k + 1); // bump key to restart card-enter animations
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">

        {/* Header */}
        <div
          ref={headerRef}
          className="reveal flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
              04 / Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-heading text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              Selected Work
            </h2>
          </div>
          <ProjectFilter active={activeFilter} onChange={handleFilterChange} />
        </div>

        {/* Grid — key forces remount of cards on filter change for animation */}
        <div
          key={filterKey}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          aria-live="polite"
          aria-label="Filtered projects"
        >
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              animationIndex={i}
              reduced={reduced}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
