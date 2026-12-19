import { useState } from 'react';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';
// Devicon logos that are black and would vanish on the dark background (only inverted in dark mode)
const DARK_ICONS = new Set(['nextjs', 'express', 'github', 'apple', 'vercel', 'flask', 'rust', 'socketio', 'threejs', 'markdown', 'nextjs-line']);

function SkillIcon({ icon, name }) {
  // icon can be a full URL or a devicon slug like "react"
  const sources = !icon
    ? []
    : /^https?:\/\//.test(icon)
      ? [icon]
      : [`${DEVICON}/${icon}/${icon}-original.svg`, `${DEVICON}/${icon}/${icon}-plain.svg`];
  const [attempt, setAttempt] = useState(0);

  if (attempt >= sources.length) return null;
  return (
    <img
      src={sources[attempt]}
      alt=""
      aria-hidden
      loading="lazy"
      className={`size-4 ${DARK_ICONS.has(icon) ? 'in-data-[theme=light]:invert-0 invert' : ''}`}
      onError={() => setAttempt((a) => a + 1)}
      title={name}
    />
  );
}

export default function Skills({ skills, index }) {
  // Group by category, keeping the order categories first appear in.
  const groups = [];
  const byCat = new Map();
  for (const s of skills) {
    if (!byCat.has(s.category)) {
      byCat.set(s.category, []);
      groups.push(s.category);
    }
    byCat.get(s.category).push(s);
  }

  return (
    <Section id="skills" index={index} title="Tech stack">
      <div className="grid gap-4 sm:grid-cols-2">
        {groups.map((cat, i) => (
          <Reveal key={cat} delay={i * 60} className="card p-5">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-zinc-500">{cat}</h3>
            <ul className="flex flex-wrap gap-2">
              {byCat.get(cat).map((s) => (
                <li key={s.id} className="chip text-sm">
                  <SkillIcon icon={s.icon} name={s.name} />
                  {s.name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
