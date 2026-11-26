import SocialLinks from './SocialLinks.jsx';

export default function Footer({ profile }) {
  return (
    <footer className="border-t border-line py-8">
      <div className="container-page flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-zinc-500">
          © {new Date().getFullYear()} {profile.name}. Built with React, Express &amp; Supabase.
        </p>
        <SocialLinks profile={profile} />
      </div>
    </footer>
  );
}
