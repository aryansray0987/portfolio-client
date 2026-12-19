import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar({ name, links, resumeUrl }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const initials = (name || 'Me')
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors ${
        scrolled || open ? 'border-b border-line bg-bg/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="font-mono text-sm font-medium text-zinc-100" aria-label="Back to top">
          <span className="text-accent">&lt;</span>
          {initials}
          <span className="text-accent"> /&gt;</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l, i) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="rounded-md px-3 py-2 text-sm text-zinc-400 transition-colors hover:text-zinc-100">
                <span className="font-mono text-xs text-accent">0{i + 1}.</span> {l.label}
              </a>
            </li>
          ))}
          {resumeUrl && (
            <li className="ml-2">
              <a href={resumeUrl} target="_blank" rel="noreferrer" className="btn-outline py-1.5 font-mono text-xs">
                Resume
              </a>
            </li>
          )}
          <li className="ml-3 flex">
            <ThemeToggle />
          </li>
        </ul>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="btn-ghost p-2"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="container-page flex flex-col gap-1 pb-4 md:hidden">
          {links.map((l, i) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2.5 text-zinc-300 hover:bg-surface"
              >
                <span className="font-mono text-xs text-accent">0{i + 1}.</span> {l.label}
              </a>
            </li>
          ))}
          {resumeUrl && (
            <li>
              <a href={resumeUrl} target="_blank" rel="noreferrer" className="block rounded-md px-3 py-2.5 text-accent">
                Resume ↗
              </a>
            </li>
          )}
        </ul>
      )}
    </header>
  );
}
