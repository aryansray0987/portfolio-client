import { useCallback, useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2, X } from 'lucide-react';
import { api } from '../lib/api.js';
import { collections } from './config.js';
import Field from './Field.jsx';
import PageHeader from './PageHeader.jsx';
import Spinner from '../components/Spinner.jsx';

function Editor({ cfg, collection, item, onClose, onSaved }) {
  const isNew = !item.id;
  const [form, setForm] = useState(item);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const body = Object.fromEntries(cfg.fields.map((f) => [f.name, form[f.name] ?? null]));
      await api(isNew ? `/admin/${collection}` : `/admin/${collection}/${item.id}`, {
        method: isNew ? 'POST' : 'PUT',
        body,
      });
      onSaved();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={`${isNew ? 'Add' : 'Edit'} ${cfg.singular}`}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <form onSubmit={save} className="relative flex h-full w-full max-w-xl flex-col border-l border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="font-semibold text-zinc-100">
            {isNew ? 'Add' : 'Edit'} {cfg.singular}
          </h2>
          <button type="button" className="btn-ghost p-2" onClick={onClose} aria-label="Close">
            <X className="size-5" />
          </button>
        </div>
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
          {cfg.fields.map((f) => (
            <Field key={f.name} field={f} value={form[f.name]} onChange={(v) => setForm((s) => ({ ...s, [f.name]: v }))} />
          ))}
        </div>
        <div className="flex items-center gap-3 border-t border-line px-6 py-4">
          {error && <p className="mr-auto text-sm text-red-400">{error}</p>}
          <button type="button" className="btn-ghost ml-auto" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
}

function CollectionManager({ collection }) {
  const cfg = collections[collection];
  const [items, setItems] = useState(null);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    api(`/admin/${collection}`).then(setItems).catch((e) => setError(e.message));
  }, [collection]);

  useEffect(() => {
    load();
  }, [load]);

  async function move(index, dir) {
    const next = [...items];
    const target = index + dir;
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next); // optimistic
    try {
      await api(`/admin/${collection}/reorder`, { method: 'PUT', body: { ids: next.map((i) => i.id) } });
    } catch (e) {
      setError(e.message);
      load();
    }
  }

  async function remove(item) {
    if (!window.confirm(`Delete "${cfg.primary(item)}"? This can't be undone.`)) return;
    try {
      await api(`/admin/${collection}/${item.id}`, { method: 'DELETE' });
      setItems((list) => list.filter((i) => i.id !== item.id));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <PageHeader
        title={cfg.label}
        description={`Add, edit, reorder or remove ${cfg.label.toLowerCase()}. Changes go live instantly.`}
        action={
          <button type="button" className="btn-primary" onClick={() => setEditing({})}>
            <Plus className="size-4" /> Add {cfg.singular}
          </button>
        }
      />

      {error && <p className="mb-4 text-sm text-red-400">{error}</p>}
      {!items && !error && <Spinner />}

      {items && items.length === 0 && (
        <div className="card flex flex-col items-center gap-3 p-12 text-center">
          <cfg.Icon className="size-8 text-zinc-600" />
          <p className="text-zinc-300">No {cfg.label.toLowerCase()} yet</p>
          <button type="button" className="btn-outline mt-2" onClick={() => setEditing({})}>
            <Plus className="size-4" /> Add your first {cfg.singular}
          </button>
        </div>
      )}

      {items && items.length > 0 && (
        <ul className="card divide-y divide-line overflow-hidden">
          {items.map((item, i) => (
            <li key={item.id} className="flex items-center gap-3 px-3 py-3 sm:px-4">
              <div className="flex flex-col">
                <button type="button" className="btn-ghost p-1" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">
                  <ArrowUp className="size-3.5" />
                </button>
                <button type="button" className="btn-ghost p-1" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Move down">
                  <ArrowDown className="size-3.5" />
                </button>
              </div>
              {cfg.thumb && (
                <div className="hidden size-12 shrink-0 overflow-hidden rounded-md border border-line bg-bg sm:block">
                  {cfg.thumb(item) && <img src={cfg.thumb(item)} alt="" className="size-full object-cover" />}
                </div>
              )}
              <button type="button" className="min-w-0 flex-1 text-left" onClick={() => setEditing(item)}>
                <p className="truncate font-medium text-zinc-100">{cfg.primary(item)}</p>
                {cfg.secondary(item) && <p className="truncate text-sm text-zinc-500">{cfg.secondary(item)}</p>}
              </button>
              <button type="button" className="btn-ghost p-2" onClick={() => setEditing(item)} aria-label="Edit">
                <Pencil className="size-4" />
              </button>
              <button type="button" className="btn-danger p-2" onClick={() => remove(item)} aria-label="Delete">
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <Editor
          cfg={cfg}
          collection={collection}
          item={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            load();
          }}
        />
      )}
    </>
  );
}

export default function CollectionPage() {
  const { collection } = useParams();
  if (!collections[collection]) return <Navigate to="/admin" replace />;
  // key resets all state when switching between collections
  return <CollectionManager key={collection} collection={collection} />;
}
