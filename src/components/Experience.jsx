import Section from './Section.jsx';
import Reveal from './Reveal.jsx';

const lines = (text) => (text || '').split('\n').map((l) => l.replace(/^[-•*]\s*/, '').trim()).filter(Boolean);

export default function Experience({ experience, index }) {
  return (
    <Section id="experience" index={index} title="Experience">
      <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-8">
        {experience.map((e, i) => (
          <Reveal as="li" key={e.id} delay={i * 60} className="relative">
            <span className="absolute top-1.5 -left-[29px] size-2.5 rounded-full border-2 border-bg bg-accent ring-4 ring-accent/15 sm:-left-[37px]" />
            <p className="font-mono text-xs text-zinc-500">
              {e.start_date || '—'} — {e.end_date || 'Present'}
              {e.location && <span> · {e.location}</span>}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-zinc-100">
              {e.role} <span className="text-accent">@ {e.company}</span>
            </h3>
            {lines(e.description).length > 0 && (
              <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                {lines(e.description).map((l, j) => (
                  <li key={j} className="flex gap-3">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
