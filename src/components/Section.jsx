import Reveal from './Reveal.jsx';

export default function Section({ id, index, title, children }) {
  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-24">
      <Reveal>
        <h2 className="mb-10 flex items-center gap-4">
          {index && <span className="font-mono text-sm text-accent">{index}.</span>}
          <span className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">{title}</span>
          <span className="h-px flex-1 bg-line" aria-hidden />
        </h2>
      </Reveal>
      {children}
    </section>
  );
}
