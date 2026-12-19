import { useState } from 'react';
import { NavLink, Outlet, useNavigate, useOutletContext } from 'react-router-dom';
import { ExternalLink, Inbox, LayoutDashboard, LogOut, Menu, UserRound, X } from 'lucide-react';
import { auth } from '../lib/api.js';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { collections } from './config.js';

const nav = [
  { to: '/admin', label: 'Dashboard', Icon: LayoutDashboard, end: true },
  { to: '/admin/profile', label: 'Profile', Icon: UserRound },
  ...Object.entries(collections).map(([key, c]) => ({ to: `/admin/${key}`, label: c.label, Icon: c.Icon })),
  { to: '/admin/messages', label: 'Messages', Icon: Inbox },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const { admin } = useOutletContext();
  const [open, setOpen] = useState(false);

  function logout() {
    auth.clear();
    navigate('/admin/login', { replace: true });
  }

  const sidebar = (
    <nav className="flex h-full flex-col gap-1 p-4">
      <p className="mb-4 px-3 font-mono text-sm text-zinc-100">
        <span className="text-accent">~/</span>admin
      </p>
      {nav.map(({ to, label, Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
              isActive ? 'bg-elevated text-zinc-100' : 'text-zinc-400 hover:bg-elevated/60 hover:text-zinc-200'
            }`
          }
        >
          <Icon className="size-4" /> {label}
        </NavLink>
      ))}

      <div className="mt-auto space-y-1 border-t border-line pt-4">
        <div className="flex items-center justify-between px-3 py-2 text-sm text-zinc-400">
          Light mode <ThemeToggle />
        </div>
        <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-zinc-400 hover:text-zinc-200">
          <ExternalLink className="size-4" /> View site
        </a>
        <button type="button" onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-zinc-400 hover:text-red-400">
          <LogOut className="size-4" /> Log out
        </button>
        {admin?.email && <p className="truncate px-3 pt-2 text-xs text-zinc-600">{admin.email}</p>}
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen md:flex">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 border-r border-line bg-surface md:block">{sidebar}</aside>

      {/* Mobile top bar + drawer */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-surface px-4 md:hidden">
        <p className="font-mono text-sm text-zinc-100">
          <span className="text-accent">~/</span>admin
        </p>
        <button type="button" className="btn-ghost p-2" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu className="size-5" />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 border-r border-line bg-surface">
            <button type="button" className="btn-ghost absolute top-3 right-3 p-2" onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="size-5" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
