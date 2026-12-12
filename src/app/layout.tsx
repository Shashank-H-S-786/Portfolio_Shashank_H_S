import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/components/ThemeProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Shashank H S | Software Developer & Analyst',
  description:
    'Computer Science (AI & ML) student with hands-on experience in full-stack development, machine learning and blockchain. Completed a research internship focused on tamper-proof content verification using Solidity, SHA-256 and IPFS. Skilled in Python, Java, JavaScript and SQL, with projects spanning REST APIs, role-based access control and explainable ML. Seeking a software engineering role to build secure, reliable and data-driven solutions.',
};

/**
 * Inline script that runs before paint to prevent a flash of wrong theme.
 * Reads localStorage, falls back to prefers-color-scheme, then dark.
 */
const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var theme;
    if (saved === 'light' || saved === 'dark') {
      theme = saved;
    } else {
      theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    var root = document.documentElement;
    root.dataset.theme = theme;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', theme);
  } catch(e) {}
})();
`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" className="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark light" />

        {/* Preload self-hosted fonts — zero render-blocking */}
        <link
          rel="preload"
          href="/fonts/SpaceGrotesk-VariableFont_wght.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/JetBrainsMono-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        {/* Anti-flash theme script — must be before <body> */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
