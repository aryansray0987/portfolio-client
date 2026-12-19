import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FolderGit2, Star } from 'lucide-react';
import Section from './Section.jsx';
import Reveal from './Reveal.jsx';
import { GithubIcon } from './icons.jsx';
import { useTheme } from '../lib/theme.js';
import SpotlightCard from './reactbits/SpotlightCard.jsx';

const INITIAL = 6;

export function ProjectLinks({ project, className = '' }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {project.github_url && (
        <a
          href={project.github_url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} source code`}
          className="relative z-10 rounded-md p-2 text-zinc-500 transition-colors hover:text-accent"
        >
          <GithubIcon className="size-4.5" />
        </a>
      )}
      {project.live_url && (
        <a
          href={project.live_url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} live demo`}
          className="relative z-10 rounded-md p-2 text-zinc-500 transition-colors hover:text-accent"
        >
          <ArrowUpRight className="size-5" />
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, delay }) {
  const { theme, colors } = useTheme();

  return (
    <Reveal delay={delay} as="article" className="flex">
      <SpotlightCard
        className="group flex w-full flex-col rounded-xl! p-0!"
        style={{ '--spotlight-card-surface': 'var(--color-surface)', '--spotlight-card-shadow': 'none' }}
        theme={theme}
        spotlightColor={colors.accent}
        intensity={0.12}
        spotlightSize={260}
        borderGlow={0.7}
        proximity={60}
      >
      {project.image_url ? (
        <div className="aspect-video overflow-hidden border-b border-line bg-elevated">
          <img
            src={project.image_url}
            alt=""
            loading="lazy"
            className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div className="flex aspect-video items-center justify-center border-b border-line bg-elevated">
          <FolderGit2 className="size-10 text-zinc-700" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-zinc-100">
            {/* stretched link: the whole card is clickable */}
            <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
              {project.title}
            </Link>
          </h3>
          <ProjectLinks project={project} className="-mr-2 -mt-1" />
        </div>

        {project.featured && (
          <p className="mt-1 flex items-center gap-1 font-mono text-xs text-accent">
            <Star className="size-3 fill-current" /> Featured
          </p>
        )}

        {project.summary && <p className="mt-3 text-sm leading-relaxed">{project.summary}</p>}

        {project.tech?.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-5 font-mono text-xs text-zinc-500">
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>
      </SpotlightCard>
    </Reveal>
  );
}

export default function Projects({ projects, index }) {
  const [showAll, setShowAll] = useState(false);
  const sorted = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));
  const visible = showAll ? sorted : sorted.slice(0, INITIAL);

  return (
    <Section id="projects" index={index} title="Projects">
      <div className="grid gap-5 sm:grid-cols-2">
        {visible.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={(i % 2) * 80} />
        ))}
      </div>
      {sorted.length > INITIAL && (
        <div className="mt-10 text-center">
          <button type="button" className="btn-outline" onClick={() => setShowAll((s) => !s)}>
            {showAll ? 'Show less' : `Show all ${sorted.length} projects`}
          </button>
        </div>
      )}
    </Section>
  );
}
