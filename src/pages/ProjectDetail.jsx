import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { api } from '../lib/api.js';
import ThemeToggle from '../components/ThemeToggle.jsx';
import Spinner from '../components/Spinner.jsx';
import { GithubIcon } from '../components/icons.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setProject(null);
    setError('');
    api(`/projects/${encodeURIComponent(slug)}`)
      .then((p) => {
        setProject(p);
        document.title = p.title;
        window.scrollTo(0, 0);
      })
      .catch((err) => setError(err.message));
  }, [slug]);

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-zinc-300">{error}</p>
        <Link to="/#projects" className="link-accent">
          ← Back to projects
        </Link>
      </div>
    );
  }
  if (!project) return <Spinner fullscreen />;

  return (
    <main className="container-page max-w-3xl py-12 sm:py-20">
      <div className="mb-10 flex items-center justify-between">
        <Link to="/#projects" className="btn-ghost -ml-4">
          <ArrowLeft className="size-4" /> Back
        </Link>
        <ThemeToggle />
      </div>

      <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">{project.title}</h1>
      {project.summary && <p className="mt-4 text-lg leading-relaxed">{project.summary}</p>}

      <div className="mt-6 flex flex-wrap gap-3">
        {project.live_url && (
          <a href={project.live_url} target="_blank" rel="noreferrer" className="btn-primary">
            Live demo <ArrowUpRight className="size-4" />
          </a>
        )}
        {project.github_url && (
          <a href={project.github_url} target="_blank" rel="noreferrer" className="btn-outline">
            <GithubIcon className="size-4" /> Source code
          </a>
        )}
      </div>

      {project.tech?.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      )}

      {project.image_url && (
        <img src={project.image_url} alt={project.title} className="mt-10 w-full rounded-xl border border-line" />
      )}

      {project.description && (
        <div className="mt-10 whitespace-pre-line text-base leading-relaxed">{project.description}</div>
      )}
    </main>
  );
}
