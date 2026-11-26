import { Globe, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, XIcon } from './icons.jsx';

export default function SocialLinks({ profile, className = '' }) {
  const items = [
    profile.github_url && { href: profile.github_url, label: 'GitHub', Icon: GithubIcon },
    profile.linkedin_url && { href: profile.linkedin_url, label: 'LinkedIn', Icon: LinkedinIcon },
    profile.twitter_url && { href: profile.twitter_url, label: 'X / Twitter', Icon: XIcon },
    profile.website_url && { href: profile.website_url, label: 'Website', Icon: Globe },
    profile.email && { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
  ].filter(Boolean);

  if (!items.length) return null;

  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noreferrer"
            aria-label={label}
            title={label}
            className="flex size-10 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-surface hover:text-accent"
          >
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
