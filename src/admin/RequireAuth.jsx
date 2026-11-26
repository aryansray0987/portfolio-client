import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { api, auth } from '../lib/api.js';
import Spinner from '../components/Spinner.jsx';

/** Guards every /admin route: verifies the stored token with the server first. */
export default function RequireAuth() {
  const [state, setState] = useState(auth.get() ? 'checking' : 'denied');
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    if (state !== 'checking') return;
    api('/auth/me')
      .then((me) => {
        setAdmin(me);
        setState('ok');
      })
      .catch(() => {
        auth.clear();
        setState('denied');
      });
  }, [state]);

  if (state === 'denied') return <Navigate to="/admin/login" replace />;
  if (state === 'checking') return <Spinner fullscreen label="Checking session…" />;
  return <Outlet context={{ admin }} />;
}
