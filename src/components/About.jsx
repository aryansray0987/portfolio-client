import { GraduationCap, Mail, MapPin } from 'lucide-react';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';

export default function About({ profile, education, index }) {
  const latestEdu = education[0];
  const facts = [
    profile.location && { Icon: MapPin, text: profile.location },
    latestEdu && { Icon: GraduationCap, text: `${latestEdu.degree}, ${latestEdu.institution}` },
    profile.email && { Icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
  ].filter(Boolean);

  return (
    <Section id="about" index={index} title="About me">
      <div className="grid items-start gap-12 md:grid-cols-[1fr_260px]">
        <Reveal>
          <p className="whitespace-pre-line text-base leading-relaxed sm:text-lg">{profile.bio}</p>
          {facts.length > 0 && (
            <ul className="mt-8 space-y-3 text-sm">
              {facts.map(({ Icon, text, href }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon className="size-4 shrink-0 text-accent" />
                  {href ? (
                    <a href={href} className="hover:text-zinc-100">
                      {text}
                    </a>
                  ) : (
                    <span>{text}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        {profile.avatar_url && (
          <Reveal delay={150} className="mx-auto w-full max-w-[260px]">
            <div className="group relative">
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-accent/40 transition-transform group-hover:translate-x-2 group-hover:translate-y-2" />
              <img
                src={profile.avatar_url}
                alt={profile.name}
                className="relative aspect-square w-full rounded-2xl object-cover grayscale transition duration-500 group-hover:grayscale-0"
              />
            </div>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
