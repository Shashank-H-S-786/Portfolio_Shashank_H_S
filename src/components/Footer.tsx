import { profileData } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-[var(--text-muted)]">
          © 2026 {profileData.fullName}
        </p>
        <nav aria-label="Footer navigation" className="flex items-center gap-5">
          {[
            { href: '#about',    label: 'About'    },
            { href: '#projects', label: 'Projects' },
            { href: '#contact',  label: 'Contact'  },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
