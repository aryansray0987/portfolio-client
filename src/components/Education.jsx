import { GraduationCap } from 'lucide-react';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';

export default function Education({ education, index }) {
  return (
    <Section id="education" index={index} title="Education">
      <div className="space-y-4">
        {education.map((e, i) => (
          <Reveal key={e.id} delay={i * 60} className="card flex gap-4 p-5 sm:p-6">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-line bg-elevated">
              <GraduationCap className="size-5 text-accent" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-semibold text-zinc-100">
                  {e.degree}
                  {e.field && <span className="text-zinc-400"> in {e.field}</span>}
                </h3>
                {(e.start_year || e.end_year) && (
                  <p className="font-mono text-xs text-zinc-500">
                    {e.start_year} — {e.end_year || 'Present'}
                  </p>
                )}
              </div>
              <p className="mt-1 text-sm">{e.institution}</p>
              {e.grade && <p className="mt-2 font-mono text-xs text-accent">{e.grade}</p>}
              {e.description && <p className="mt-3 whitespace-pre-line text-sm leading-relaxed">{e.description}</p>}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
