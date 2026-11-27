# Portfolio Client

The frontend for my portfolio: a minimal dark public site plus an admin panel at `/admin` for managing all of its content.

**Live:** <https://aryangupta123.netlify.app>

**Stack:** React 19 · Vite · Tailwind CSS v4 · React Router · lucide-react · GSAP · React Bits components

The backend lives in a separate repo: [portfolio-server](https://github.com/aryansray0987/portfolio-server) (Express + Supabase API, hosted on Render).

```
Browser ──► this site (Netlify) ──fetch /api/...──► portfolio-server (Render) ──► Supabase
```

## Run locally
```bash
npm install
npm run dev     # http://localhost:5173
```
- In dev, Vite proxies `/api` to `http://localhost:5000`, so the API must also be running locally.
- Leave `VITE_API_URL` empty (no `.env` file is needed for local development).

## Environment variables

| Variable | Local | Production |
|---|---|---|
| `VITE_API_URL` | empty (uses the Vite proxy) | `https://portfolio-server-axm9.onrender.com` (no trailing `/`, no `/api`) |

- Only variables starting with `VITE_` are exposed to browser code.
- The value is baked into the JavaScript **at build time**, so after changing it on the host you must **trigger a new deploy**.
- It is not a secret (it's visible in the browser). Never put server secrets in `VITE_` variables.

## Deploy (Netlify)
1. **Add new project → Import an existing project → GitHub** → pick this repo.
2. Build settings: base directory empty, build command `npm run build`, publish directory `dist`.
3. **Project configuration → Environment variables:** add `VITE_API_URL` (scope must include **Builds**).
4. Deploy. If you add or change the variable later, use **Deploys → Trigger deploy → Clear cache and deploy project**.
5. Make sure **Access & security → Visitor access** is set to public (no password or Netlify-login protection).
6. Add the site's URL to the API's `CLIENT_URL` env var on Render, or the browser will block the requests (CORS, shows as "Failed to fetch").

SPA routing (so refreshing `/admin` or `/projects/<slug>` works) is handled by `public/_redirects`.

Every push to `main` redeploys the site automatically. If a build fails, the previous version stays live.

### Alternative: Vercel
Same build settings and env var. `vercel.json` handles SPA routing there.

## Admin panel
Go to `/admin` (not linked from the public site). Log in with the admin email and password configured on the API.
Content changes made in the admin panel go live immediately, with no redeploy.

## Structure
```
src/
├── components/     public sections: Hero, About, Skills, Projects, Experience, Education, Certifications, Contact
│   └── reactbits/  DotGrid, SplitText, SpotlightCard, StarBorder (from reactbits.dev, MIT + Commons Clause)
├── pages/          Home, ProjectDetail (/projects/:slug), NotFound
├── admin/          Login, auth guard, layout, dashboard, profile editor, generic collection editor, messages
│   └── config.js   form fields for each content type (must match the API's whitelist)
└── lib/api.js      fetch wrapper: base URL, JWT header, error handling, file upload
```
