# William Tay — Portfolio

A static one-page portfolio site built from your CV. Three files, no build step, no dependencies to install — ready for GitHub Pages.

```
index.html    the page
styles.css    all styling
script.js     small scroll-reveal effect
```

## Publish it on GitHub Pages

1. **Create a repo.** On github.com, click **New repository**. A good name is `william-tay-portfolio` or `<your-username>.github.io` (the second option gives you a URL with no repo name in it — see note below).
2. **Add these three files** to the repo. Easiest way: on the repo page, click **Add file → Upload files**, then drag in `index.html`, `styles.css`, and `script.js`. Commit directly to `main`.
3. **Turn on Pages.** Go to **Settings → Pages**. Under "Build and deployment", set **Source** to `Deploy from a branch`, **Branch** to `main` and folder to `/ (root)`. Click **Save**.
4. **Wait about a minute**, then refresh that same Settings → Pages screen — GitHub shows the live URL at the top once it's built.

Your URL will be:
- `https://<your-username>.github.io/<repo-name>/` for a normal repo, or
- `https://<your-username>.github.io/` if you named the repo exactly `<your-username>.github.io`

## Making changes later

Edit any of the three files (on github.com directly, or clone the repo and edit locally), commit, and Pages rebuilds automatically within a minute or two — no extra steps.

## Customising

- **Colours and fonts** live at the top of `styles.css` under `:root { ... }`.
- **Text content** lives in `index.html` — each section is labelled with an HTML comment (`<!-- ROUTE / EXPERIENCE -->` etc.).
- To add a **downloadable CV/résumé**, drop a PDF into the repo (e.g. `William-Tay-CV.pdf`) and add a button in the hero:
  ```html
  <a class="btn btn-ghost" href="William-Tay-CV.pdf" target="_blank">Download CV ↗</a>
  ```
