import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, Maximize2, X } from 'lucide-react';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';

/** Full-screen image viewer. Closes on Escape, backdrop click or the X button. */
function Lightbox({ cert, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button type="button" className="btn-ghost absolute top-4 right-4 p-2 text-white! hover:bg-white/10!" onClick={onClose} aria-label="Close" autoFocus>
        <X className="size-6" />
      </button>
      <img
        src={cert.image_url}
        alt={cert.title}
        className="max-h-[80vh] max-w-full rounded-lg border border-line object-contain shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
      <p className="text-center text-sm text-white/85">
        {cert.title}
        {cert.issuer && <span className="text-white/60"> · {cert.issuer}</span>}
      </p>
    </div>
  );
}

function CertCard({ cert, delay, onOpen }) {
  return (
    <Reveal delay={delay} className="card group flex flex-col overflow-hidden transition-colors hover:border-zinc-700">
      {cert.image_url ? (
        <button
          type="button"
          onClick={() => onOpen(cert)}
          className="relative block aspect-[4/3] overflow-hidden border-b border-line bg-elevated"
          aria-label={`View ${cert.title} certificate`}
        >
          <img
            src={cert.image_url}
            alt=""
            loading="lazy"
            className="size-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute right-2 bottom-2 flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 text-xs text-white/90 opacity-0 transition-opacity group-hover:opacity-100">
            <Maximize2 className="size-3" /> View
          </span>
        </button>
      ) : (
        <div className="flex aspect-[4/3] items-center justify-center border-b border-line bg-elevated">
          <Award className="size-10 text-zinc-700" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-medium leading-snug text-zinc-100">{cert.title}</h3>
        {(cert.issuer || cert.issued_on) && (
          <p className="mt-1 text-sm text-zinc-500">{[cert.issuer, cert.issued_on].filter(Boolean).join(' · ')}</p>
        )}
        {cert.url && (
          <a
            href={cert.url}
            target="_blank"
            rel="noreferrer"
            className="mt-auto inline-flex items-center gap-1 pt-3 text-sm text-accent hover:underline"
          >
            View credential <ArrowUpRight className="size-3.5" />
          </a>
        )}
      </div>
    </Reveal>
  );
}

export default function Certifications({ certifications, index }) {
  const [open, setOpen] = useState(null);

  return (
    <Section id="certifications" index={index} title="Certifications">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <CertCard key={c.id} cert={c} delay={(i % 3) * 60} onOpen={setOpen} />
        ))}
      </div>
      {open && <Lightbox cert={open} onClose={() => setOpen(null)} />}
    </Section>
  );
}
