import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import Experience from '../components/Experience.jsx';
import Education from '../components/Education.jsx';
import Certifications from '../components/Certifications.jsx';
import Contact from '../components/Contact.jsx';
import Footer from '../components/Footer.jsx';
import Spinner from '../components/Spinner.jsx';

export default function Home() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [slow, setSlow] = useState(false);

  const load = useCallback(async () => {
    setError('');
    setSlow(false);
    // Render's free tier sleeps when idle; tell visitors why the first load is slow.
    const timer = setTimeout(() => setSlow(true), 3000);
    try {
      setData(await api('/portfolio'));
    } catch (err) {
      setError(err.message);
    } finally {
      clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!data?.profile) return;
    const { name, title } = data.profile;
    document.title = title ? `${name} — ${title}` : name;
    // Sections only exist after data loads, so honour links like "/#projects" now.
    if (window.location.hash) {
      requestAnimationFrame(() => document.querySelector(window.location.hash)?.scrollIntoView());
    }
  }, [data]);

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-zinc-300">Couldn&apos;t load the portfolio.</p>
        <p className="text-sm text-zinc-500">{error}</p>
        <button type="button" className="btn-outline" onClick={load}>
          Try again
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <Spinner />
        {slow && (
          <p className="max-w-xs text-sm text-zinc-500">
            Waking up the server — free hosting naps when idle. This can take up to 30 seconds.
          </p>
        )}
      </div>
    );
  }

  const { profile, projects, skills, experience, education, certifications } = data;

  // Only show sections that have content; number them in order.
  const sections = [
    { id: 'about', label: 'About', show: Boolean(profile.bio) },
    { id: 'skills', label: 'Skills', show: skills.length > 0 },
    { id: 'projects', label: 'Projects', show: projects.length > 0 },
    { id: 'experience', label: 'Experience', show: experience.length > 0 },
    { id: 'education', label: 'Education', show: education.length > 0 },
    { id: 'certifications', label: 'Certifications', show: certifications.length > 0 },
    { id: 'contact', label: 'Contact', show: true },
  ].filter((s) => s.show);

  const num = (id) => String(sections.findIndex((s) => s.id === id) + 1).padStart(2, '0');
  const has = (id) => sections.some((s) => s.id === id);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-zinc-950">
        Skip to content
      </a>
      <Navbar name={profile.name} links={sections} resumeUrl={profile.resume_url} />
      <main id="main">
        {/* Hero is full-width (for the dot grid); everything else sits in the page container */}
        <Hero profile={profile} hasProjects={projects.length > 0} />
        <div className="container-page">
          {has('about') && <About profile={profile} education={education} index={num('about')} />}
          {has('skills') && <Skills skills={skills} index={num('skills')} />}
          {has('projects') && <Projects projects={projects} index={num('projects')} />}
          {has('experience') && <Experience experience={experience} index={num('experience')} />}
          {has('education') && <Education education={education} index={num('education')} />}
          {has('certifications') && <Certifications certifications={certifications} index={num('certifications')} />}
          <Contact profile={profile} index={num('contact')} />
        </div>
      </main>
      <Footer profile={profile} />
    </>
  );
}
