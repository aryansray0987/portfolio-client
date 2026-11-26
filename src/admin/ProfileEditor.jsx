import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { api } from '../lib/api.js';
import { profileFields } from './config.js';
import Field from './Field.jsx';
import PageHeader from './PageHeader.jsx';
import Spinner from '../components/Spinner.jsx';

export default function ProfileEditor() {
  const [form, setForm] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | saving | saved
  const [error, setError] = useState('');

  useEffect(() => {
    api('/admin/profile').then(setForm).catch((e) => setError(e.message));
  }, []);

  const set = (name) => (value) => {
    setForm((f) => ({ ...f, [name]: value }));
    setStatus('idle');
  };

  async function save(e) {
    e.preventDefault();
    setStatus('saving');
    setError('');
    try {
      const body = Object.fromEntries(profileFields.map((f) => [f.name, form[f.name]]));
      setForm(await api('/admin/profile', { method: 'PUT', body }));
      setStatus('saved');
    } catch (err) {
      setError(err.message);
      setStatus('idle');
    }
  }

  if (!form) return error ? <p className="text-sm text-red-400">{error}</p> : <Spinner />;

  return (
    <>
      <PageHeader title="Profile" description="Your name, bio, photo, resume and social links." />
      <form onSubmit={save} className="card space-y-5 p-6">
        {profileFields.map((f) => (
          <Field key={f.name} field={f} value={form[f.name]} onChange={set(f.name)} />
        ))}
        {error && <p className="text-sm text-red-400">{error}</p>}
        <div className="flex items-center gap-3 border-t border-line pt-5">
          <button type="submit" className="btn-primary" disabled={status === 'saving'}>
            {status === 'saving' ? 'Saving…' : 'Save changes'}
          </button>
          {status === 'saved' && (
            <span className="flex items-center gap-1.5 text-sm text-accent">
              <Check className="size-4" /> Saved
            </span>
          )}
        </div>
      </form>
    </>
  );
}
