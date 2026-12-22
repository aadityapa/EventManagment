# Nexyyra Events — www.nexyyra.com

Website of Nexyyra Events and Promotions Private Limited: luxury weddings,
destination weddings and corporate events across India.

## Folder structure

| Path | What it is |
|---|---|
| `frontend/` | The whole website — a Next.js app (pages, design, content, API routes, images) |
| `frontend/src/app/` | Pages and server API routes (App Router) |
| `frontend/src/brand/` | Design system, page views and site content data |
| `frontend/src/data/` | Services, blog posts, team |
| `frontend/public/` | Images, icons, llms.txt and other public files |
| `scripts/` | Owner tooling for the Stitch page exports |
| `start.bat` | Double-click → run the site locally at http://localhost:3000 |
| `push to github.bat` | Double-click → save all changes and upload to GitHub |

There is no separate backend: the site's forms post to its own
`/api/inquiry` route, which delivers leads to a webhook and/or email
(see `.env.example`).

## Everyday use

- **Run the site on this computer:** double-click `start.bat`.
  First run installs and builds (a few minutes); afterwards it starts in seconds.
- **Publish changes:** double-click `push to github.bat`.
  Vercel then builds and deploys automatically (Root Directory: `frontend`).

## For developers

```bash
cd frontend
npm install
npm run dev        # dev server
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run build      # production build
npm start          # serve the production build
```

Node 22 or 24. Secrets live in `.env` / `frontend/.env.local` (git-ignored);
`.env.example` documents every variable.

## Production notes

- Vercel project settings: Root Directory `frontend`, Next.js preset.
- Leads: set `INQUIRY_WEBHOOK_URL` and/or `RESEND_API_KEY` +
  `INQUIRY_EMAIL_TO` in Vercel, or every inquiry falls back to WhatsApp.
- Also required in Vercel: `NEXTAUTH_SECRET` (admin/dashboard auth) and
  `CRON_SECRET` (daily media sync from Google Drive).
- AI chat assistant: set `OPENAI_API_KEY` in Vercel (server-side only), or
  the chat hands every visitor to WhatsApp.
- Content rules (no unverifiable claims, concept labelling, price story):
  `frontend/DESIGN.md` §1.
