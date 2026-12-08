# Oceanac

A static landing page for **Oceanac** — calm water for teams that ship.
Plain HTML, CSS and JavaScript. No build step, no dependencies, no framework.

## Live site

Once GitHub Pages is on, the site lives at:

```
https://<your-github-username>.github.io/oceanac-903i8/
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Landing page |
| `styles.css` | All styling, responsive, reduced-motion safe |
| `script.js` | Nav, scroll reveals, pricing toggle, demo form |
| `favicon.svg` | Tab icon |
| `404.html` | Custom not-found page |
| `.nojekyll` | Skip Jekyll processing on Pages |

## Run locally

Just open `index.html` in a browser. Or serve it:

```bash
python -m http.server 8080
# http://localhost:8080
```

## Deploy to GitHub Pages (free)

1. Create a **public** repo named `oceanac-903i8`.
2. Push this folder to it:

```bash
git init
git add .
git commit -m "Oceanac landing page"
git branch -M main
git remote add origin https://github.com/<username>/oceanac-903i8.git
git push -u origin main
```

3. Repo → **Settings** → **Pages** → Source: **Deploy from a branch** →
   Branch: `main`, folder: `/` → **Save**.
4. Wait ~60 seconds. Site is live at
   `https://<username>.github.io/oceanac-903i8/`.

## Customize

- Brand, copy and sections: `index.html`
- Colors, type, spacing: the `:root` block at the top of `styles.css`
- Email capture: `script.js` → `form.addEventListener("submit", ...)`
  currently a demo. Point it at a Formspree / your own endpoint.
- Links in the footer and nav are placeholders (`#`) — swap them in.

## Notes

- Google Fonts is the only external request.
- All animation respects `prefers-reduced-motion`.
- No analytics, no cookies, no trackers.
