import { ArrowRight, FileText } from 'lucide-react';
import SocialLinks from './SocialLinks.jsx';
import DotGrid from './reactbits/DotGrid.jsx';
import SplitText from './reactbits/SplitText.jsx';
import StarBorder from './reactbits/StarBorder.jsx';
import { useTheme } from '../lib/theme.js';

export default function Hero({ profile, hasProjects }) {
  const { theme, colors } = useTheme();

  return (
    <section id="top" className="relative isolate flex min-h-[92vh] items-center overflow-hidden pt-16">
      {/* Interactive dot grid background (full width) */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <DotGrid
          dotSize={3}
          gap={22}
          baseColor={colors.dots}
          activeColor={colors.accent}
          proximity={130}
          glow={0.6}
          fade={0.7}
        />
      </div>
      {/* Blend the grid into the page below */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-b from-transparent to-bg" />

      <div className="container-page">
        {profile.open_to_work && (
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 text-xs text-zinc-300 backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Open to opportunities
          </p>
        )}

        <p className="mb-4 font-mono text-sm text-accent">Hi, my name is</p>
        <div>
          <SplitText
            text={profile.name}
            tag="h1"
            trigger="load"
            textAlign="left"
            splitType="chars"
            delay={40}
            duration={0.9}
            className="pb-1 text-5xl leading-[1.15] font-bold tracking-tight text-zinc-100 sm:text-7xl"
          />
        </div>
        {profile.title && (
          <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-500 sm:text-5xl">{profile.title}</p>
        )}
        {profile.tagline && <p className="mt-6 max-w-xl text-lg leading-relaxed">{profile.tagline}</p>}

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {hasProjects && (
            <StarBorder as="a" href="#projects" theme={theme} color={colors.accent} radius={10} className="text-sm">
              View my work <ArrowRight className="size-4" />
            </StarBorder>
          )}
          {profile.resume_url && (
            <a href={profile.resume_url} target="_blank" rel="noreferrer" className="btn-outline">
              <FileText className="size-4" /> Resume
            </a>
          )}
          <a href="#contact" className="btn-ghost">
            Get in touch
          </a>
        </div>

        <SocialLinks profile={profile} className="mt-8 -ml-2" />
      </div>
    </section>
  );
}
