# PIN Error — static page

A single, minimal dark error screen. Plain HTML/CSS/JS. No build step.

## Live site

`https://<username>.github.io/oceanac-903i8/`

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The PIN Error screen |
| `styles.css` | All styling |
| `script.js` | Toast dismiss + Download hook |
| `favicon.svg` | `*>` tab icon |
| `404.html` | Same screen for missing routes |
| `.nojekyll` | Skip Jekyll on GitHub Pages |

## Wire the Download button

In `script.js`:

```js
const DOWNLOAD_URL = "/your-file.zip";
```

Empty means the button re-raises the "PIN not found" toast.

## Deploy

1. Create a public repo named `oceanac-903i8`.
2. Push:

```bash
git init -b main
git add .
git commit -m "PIN Error page"
git remote add origin https://github.com/<username>/oceanac-903i8.git
git push -u origin main
```

3. Settings → Pages → Deploy from a branch → `main` / root → Save.
