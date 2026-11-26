import { useEffect, useState } from 'react';
import { Inbox, Mail, MailOpen, Reply, Trash2 } from 'lucide-react';
import { api } from '../lib/api.js';
import PageHeader from './PageHeader.jsx';
import Spinner from '../components/Spinner.jsx';

const fmt = (d) => new Date(d).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

export default function Messages() {
  const [messages, setMessages] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/admin/messages').then(setMessages).catch((e) => setError(e.message));
  }, []);

  async function toggleRead(m) {
    try {
      const updated = await api(`/admin/messages/${m.id}`, { method: 'PATCH', body: { read: !m.read } });
      setMessages((list) => list.map((x) => (x.id === m.id ? updated : x)));
    } catch (e) {
      setError(e.message);
    }
  }

  async function remove(m) {
    if (!window.confirm(`Delete message from ${m.name}?`)) return;
    try {
      await api(`/admin/messages/${m.id}`, { method: 'DELETE' });
      setMessages((list) => list.filter((x) => x.id !== m.id));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <PageHeader title="Messages" description="Messages sent through the contact form." />
      {error && <p className="mb-4 text-sm text-red-400">{error}</p>}
      {!messages && !error && <Spinner />}

      {messages?.length === 0 && (
        <div className="card flex flex-col items-center gap-3 p-12 text-center">
          <Inbox className="size-8 text-zinc-600" />
          <p className="text-zinc-300">No messages yet</p>
        </div>
      )}

      <ul className="space-y-3">
        {messages?.map((m) => (
          <li key={m.id} className={`card p-5 ${m.read ? '' : 'border-accent/40'}`}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-medium text-zinc-100">
                  {!m.read && <span className="mr-2 inline-block size-2 rounded-full bg-accent align-middle" />}
                  {m.name}
                </p>
                <a href={`mailto:${m.email}`} className="text-sm text-zinc-500 hover:text-accent">
                  {m.email}
                </a>
              </div>
              <p className="font-mono text-xs text-zinc-500">{fmt(m.created_at)}</p>
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-300">{m.message}</p>
            <div className="mt-4 flex flex-wrap gap-1 border-t border-line pt-3">
              <a href={`mailto:${m.email}?subject=${encodeURIComponent('Re: your message')}`} className="btn-ghost py-1.5">
                <Reply className="size-4" /> Reply
              </a>
              <button type="button" className="btn-ghost py-1.5" onClick={() => toggleRead(m)}>
                {m.read ? <Mail className="size-4" /> : <MailOpen className="size-4" />}
                Mark as {m.read ? 'unread' : 'read'}
              </button>
              <button type="button" className="btn-danger ml-auto py-1.5" onClick={() => remove(m)}>
                <Trash2 className="size-4" /> Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
