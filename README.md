# Supanart Sukrason | Portfolio

Scroll-snap portfolio site for Supanart Sukrason, Senior Industrial AI & Digital Transformation Specialist.

Plain HTML, CSS and JavaScript. No build step and no dependencies, so it runs on GitHub Pages as-is.

## Structure

```
index.html        All content (edit text here)
css/style.css     Layout, typography, animations
js/main.js        Section themes, background swap, parallax, particles
assets/           Project images and videos
fonts/            SCGP Sans font files (delete this folder to fall back to Inter and Playfair Display)
```

## Publish on GitHub Pages

1. Create a new public repository on GitHub, for example `portfolio`.
   To get the address `https://<username>.github.io/`, name the repository `<username>.github.io` instead.
2. Upload everything in this folder to the repository root (`index.html` must sit at the top level).
3. In the repository, open **Settings**, then **Pages**.
4. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose branch `main` and folder `/ (root)`, then **Save**.
5. After a minute or so the site is live at `https://<username>.github.io/<repository>/`.

With git:

```bash
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit `http://localhost:8000`.

## Editing

- **Text and figures:** `index.html`. Each project is one `<section class="panel panel--project">`.
- **Section colours:** the `THEMES` object at the top of `js/main.js`. `tone: 'light'` switches text and navbar to dark brown.
- **Images:** replace files in `assets/` (keep the same file names, or update the `src` in `index.html`).
