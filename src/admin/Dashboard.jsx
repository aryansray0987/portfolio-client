import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Inbox, UserRound } from 'lucide-react';
import { api } from '../lib/api.js';
import { collections } from './config.js';
import PageHeader from './PageHeader.jsx';
import Spinner from '../components/Spinner.jsx';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/admin/stats').then(setStats).catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <PageHeader title="Dashboard" description="Everything on your portfolio, at a glance." />
      {error && <p className="text-sm text-red-400">{error}</p>}
      {!stats && !error && <Spinner />}

      {stats && (
        <>
          {stats.unread > 0 && (
            <Link to="/admin/messages" className="card mb-6 flex items-center gap-3 border-accent/40 p-4 text-sm text-zinc-200 hover:bg-elevated">
              <Inbox className="size-5 text-accent" />
              You have {stats.unread} unread message{stats.unread > 1 ? 's' : ''}.
            </Link>
          )}

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            <Link to="/admin/profile" className="card p-5 transition-colors hover:border-zinc-700">
              <UserRound className="size-5 text-accent" />
              <p className="mt-4 text-sm text-zinc-500">Profile</p>
              <p className="mt-1 text-sm font-medium text-zinc-100">Edit details →</p>
            </Link>
            {Object.entries(collections).map(([key, c]) => (
              <Link key={key} to={`/admin/${key}`} className="card p-5 transition-colors hover:border-zinc-700">
                <c.Icon className="size-5 text-accent" />
                <p className="mt-4 text-sm text-zinc-500">{c.label}</p>
                <p className="mt-1 text-2xl font-semibold text-zinc-100">{stats[key]}</p>
              </Link>
            ))}
            <Link to="/admin/messages" className="card p-5 transition-colors hover:border-zinc-700">
              <Inbox className="size-5 text-accent" />
              <p className="mt-4 text-sm text-zinc-500">Messages</p>
              <p className="mt-1 text-2xl font-semibold text-zinc-100">{stats.messages}</p>
            </Link>
          </div>
        </>
      )}
    </>
  );
}
