# Portfolio Client

The frontend for my portfolio: a minimal dark public site plus an admin panel at `/admin` for managing all of its content.

**Stack:** React 19 · Vite · Tailwind CSS v4 · React Router · lucide-react

The backend lives in a separate repo (Express + Supabase API).

## Run locally
```bash
npm install
npm run dev     # http://localhost:5173
```
In dev, Vite proxies `/api` to `http://localhost:5000`, so the API must be running locally.
Leave `VITE_API_URL` empty.

## Deploy

### Vercel
1. Import this repo. Vercel detects Vite: build command `npm run build`, output folder `dist`.
2. Add the env var `VITE_API_URL=https://<your-api>.onrender.com`.
3. Deploy. `vercel.json` handles SPA routing.

### Netlify
Same build settings and env var. `public/_redirects` handles SPA routing.

After deploying, add this site's URL to the API's `CLIENT_URL` env var on Render, or the browser will block the requests (CORS).

## Structure
```
src/
├── components/   public sections: Hero, About, Skills, Projects, Experience, Education, Certifications, Contact
├── pages/        Home, ProjectDetail (/projects/:slug), NotFound
├── admin/        Login, auth guard, layout, dashboard, profile editor, generic collection editor, messages
│   └── config.js form fields for each content type (must match the API's whitelist)
└── lib/api.js    fetch wrapper: base URL, JWT header, error handling
```
