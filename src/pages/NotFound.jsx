import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="font-mono text-6xl font-bold text-accent">404</p>
      <p className="text-zinc-300">This page doesn&apos;t exist.</p>
      <Link to="/" className="link-accent">
        ← Go home
      </Link>
    </main>
  );
}
