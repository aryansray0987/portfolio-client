import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../lib/theme.js';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme();
  const light = theme === 'light';
  const Icon = light ? Sun : Moon;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={light}
      aria-label="Light mode"
      title={light ? 'Switch to dark mode' : 'Switch to light mode'}
      onClick={toggle}
      className={`inline-flex h-7 w-13 shrink-0 cursor-pointer items-center rounded-full border border-line bg-elevated p-0.5 transition-colors hover:border-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    >
      <span
        className={`flex size-5.5 items-center justify-center rounded-full bg-accent text-zinc-950 transition-transform motion-reduce:transition-none ${
          light ? 'translate-x-6' : ''
        }`}
      >
        <Icon className="size-3.5" />
      </span>
    </button>
  );
}
