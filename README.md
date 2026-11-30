# Portfolio — Photography & Videography

A fast, dependency-free editorial portfolio for **Himanshu Kasliwal**. Built with
vanilla HTML/CSS/JS and a tiny Node static server for local development. The site is
100% static and can be deployed to any static host.

## Project structure

```
.
├── index.html          # All 9 page sections (single-page scroll site)
├── css/
│   └── styles.css      # Design system, layout, animations, responsive rules
├── js/
│   └── script.js       # Lightbox, custom cursor, water/portrait animation, marquee
├── assets/             # 34 optimized JPG images used by the site
├── server.js           # Zero-dependency static file server (local dev only)
├── package.json        # Metadata + start script
├── .nvmrc              # Node version pin (20)
├── .gitignore
├── LICENSE               # MIT
└── README.md
```

## Local development

```bash
# 1. Use Node 18+ (20 recommended)
nvm use            # reads .nvmrc

# 2. Start the local server
npm start          # or: node server.js

# 3. Open http://localhost:3000
```

`PORT` can be overridden: `PORT=8080 npm start`.

## Deployment (live shareable URL)

The site is static — **do not deploy `server.js`**; hosts serve files directly.

### Option A — Netlify (drag & drop, fastest)
1. Go to <https://app.netlify.com/drop>.
2. Drag the whole project folder onto the page.
3. You get a live URL like `https://random-name.netlify.app`.
4. (Optional) Site settings → *Change site name* for a clean URL.

### Option B — Netlify CLI
```bash
npm i -g netlify-cli
netlify deploy --prod --dir .
```

### Option C — Vercel
```bash
npm i -g vercel
vercel --prod
```

### Option D — GitHub Pages
1. Push this repo to GitHub.
2. Repo → *Settings → Pages → Deploy from branch* → `main` / root.
3. Live at `https://<user>.github.io/<repo>/`.

### Option E — Cloudflare Pages
Connect the GitHub repo in the Cloudflare dashboard; build command **none**,
output directory `/`.

## Prevent common deployment errors

- **Broken CSS/JS links:** paths are relative (`css/…`, `js/…`, `assets/…`). Keep the
  folder structure intact when uploading; never flatten it.
- **Blank page on GitHub Pages:** if the repo is not at `user.github.io`, relative
  paths still work — do not switch to absolute `/css/...` paths.
- **Images missing:** `assets/` must be uploaded with its subfolders. Case-sensitive
  hosts require exact filenames (all are lowercase here).
- **Custom 404s / routing:** this is a single `index.html`; no rewrite rules needed.
- **Caching during dev:** the local server sends `Cache-Control: no-cache`. On a host,
  hard-refresh (`Ctrl+Shift+R`) after updates.
- **Node version mismatch:** `server.js` needs Node 18+; `.nvmrc` pins 20.
- **Large assets:** images are already compressed; keep new uploads under ~300 KB.

## Customization

- Text & sections: edit `index.html`.
- Colors/fonts/animations: edit CSS variables at the top of `css/styles.css`.
- Interactions: `js/script.js` (lightbox, cursor, water, marquee, blur trigger).

## License

MIT — see [LICENSE](./LICENSE).