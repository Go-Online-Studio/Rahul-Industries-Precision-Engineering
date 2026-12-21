# Rahul Industries — Project Management & Export Guide

Quick reference for installing dependencies, running the site locally, checking for errors, and exporting the static `out/` build.

---

## 1. Prerequisites

- **Node.js** (v20, v22, or v24 recommended; currently works on v26 with a harmless engine warning from `superstatic`)
- **npm** (bundled with Node.js)

---

## 2. Install Dependencies

Run once after cloning or whenever `package.json` changes:

```powershell
npm install
```

---

## 3. Run Locally (Development Server)

Start the live development server at `http://localhost:3000`:

```powershell
npm run dev
```

Press `Ctrl + C` in the terminal to stop the server.

---

## 4. Check for Errors (Type Check & Lint)

Before building or deploying, verify there are no TypeScript or ESLint errors:

```powershell
# TypeScript check
npx tsc --noEmit

# ESLint check
npm run lint
```

---

## 5. Build & Export Static `out/` Folder

`next.config.ts` uses `output: isStaticExport ? 'export' : undefined` with `trailingSlash: true`.

### Windows PowerShell (Antigravity terminal)
```powershell
$env:STATIC_EXPORT='true'; npx next build
```

### Windows Command Prompt (`cmd`)
```cmd
set STATIC_EXPORT=true && npx next build
```

### macOS / Linux / Git Bash
```bash
npm run build:static
```

This generates the complete static website inside the **`out/`** folder (`index.html`, `404.html`, `services/`, `images/`, `videos/`, `og/`, `_next/`, `robots.txt`, `sitemap.xml`, `llms.txt`, and `manifest.webmanifest`).

### Standard Next.js Build (no `out/` folder)
If you deploy to a Node/Vercel server that runs `next start`:
```powershell
npm run build
npm run start
```

---

## 6. Clean Build Caches

If you ever see stale build output or want a fresh build:

```powershell
# Remove .next and out folders
Remove-Item -Recurse -Force .next, out -ErrorAction SilentlyContinue

# Rebuild static export
$env:STATIC_EXPORT='true'; npx next build
```

---

## 7. Pre-Launch Checklist

- **Domain URL**: Update `SITE_URL` in `src/lib/site-config.ts` (or set the `NEXT_PUBLIC_SITE_URL` environment variable) before building so canonical URLs, `sitemap.xml`, and `robots.txt` use your real domain instead of `https://YOUR-DOMAIN-PLACEHOLDER.com`.
- **Internal Links**: Because `trailingSlash: true` is enabled in `next.config.ts` and `vercel.json`, keep all internal links ending with `/` (e.g. `/services/`, `/services/vmc-cnc-machining/`).
- **Fonts**: `app/layout.tsx` currently uses system font fallbacks for offline build reliability. Replace the placeholder font objects with `Plus_Jakarta_Sans` / `Public_Sans` if you want Google Fonts loaded at build time.
- **Static Hosting**: Upload the contents of the **`out/`** folder to any static host (Netlify, Cloudflare Pages, GitHub Pages, cPanel, S3, etc.).
