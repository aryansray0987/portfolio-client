import { useId, useRef, useState } from 'react';
import { FileText, ImagePlus, Loader2, Trash2, Upload } from 'lucide-react';
import { uploadFile } from '../lib/api.js';

function TagsInput({ id, value, onChange }) {
  // Keep the raw text locally so typing "React, " doesn't lose the trailing comma.
  const [text, setText] = useState((value || []).join(', '));
  const tags = (value || []).filter(Boolean);
  return (
    <>
      <input
        id={id}
        className="input"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onChange(e.target.value.split(',').map((t) => t.trim()).filter(Boolean));
        }}
      />
      {tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      )}
    </>
  );
}

function UploadInput({ id, value, onChange, folder, accept, isImage }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleFile(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const { url } = await uploadFile(file, folder);
      onChange(url);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        {isImage ? (
          <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-bg">
            {value ? <img src={value} alt="" className="size-full object-cover" /> : <ImagePlus className="size-6 text-zinc-600" />}
          </div>
        ) : (
          value && (
            <a href={value} target="_blank" rel="noreferrer" className="chip hover:text-accent">
              <FileText className="size-4" /> View file
            </a>
          )
        )}
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-outline py-2" onClick={() => inputRef.current?.click()} disabled={busy}>
            {busy ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
            {busy ? 'Uploading…' : value ? 'Replace' : 'Upload'}
          </button>
          {value && (
            <button type="button" className="btn-danger py-2" onClick={() => onChange(null)}>
              <Trash2 className="size-4" /> Remove
            </button>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept || (isImage ? 'image/*' : undefined)}
          className="hidden"
          onChange={handleFile}
        />
      </div>
      <input
        id={id}
        className="input font-mono text-xs"
        placeholder="…or paste a URL"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}

export default function Field({ field, value, onChange }) {
  const id = useId();
  const listId = `${id}-list`;

  if (field.type === 'checkbox') {
    return (
      <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-line bg-bg px-3 py-3">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(e.target.checked)}
          className="size-4 accent-[var(--color-accent)]"
        />
        <span className="text-sm text-zinc-200">{field.label}</span>
      </label>
    );
  }

  let control;
  switch (field.type) {
    case 'textarea':
      control = (
        <textarea
          id={id}
          className="input resize-y"
          rows={field.rows || 4}
          value={value || ''}
          required={field.required}
          onChange={(e) => onChange(e.target.value)}
        />
      );
      break;
    case 'tags':
      control = <TagsInput id={id} value={value} onChange={onChange} />;
      break;
    case 'image':
    case 'file':
      control = (
        <UploadInput id={id} value={value} onChange={onChange} folder={field.folder} accept={field.accept} isImage={field.type === 'image'} />
      );
      break;
    default:
      control = (
        <>
          <input
            id={id}
            type={field.type === 'url' ? 'url' : 'text'}
            className="input"
            value={value || ''}
            required={field.required}
            placeholder={field.type === 'url' ? 'https://' : undefined}
            list={field.suggestions ? listId : undefined}
            onChange={(e) => onChange(e.target.value)}
          />
          {field.suggestions && (
            <datalist id={listId}>
              {field.suggestions.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          )}
        </>
      );
  }

  return (
    <div>
      <label htmlFor={id} className="label">
        {field.label}
        {field.required && <span className="text-accent"> *</span>}
      </label>
      {control}
      {field.hint && <p className="mt-1.5 text-xs text-zinc-500">{field.hint}</p>}
    </div>
  );
}
