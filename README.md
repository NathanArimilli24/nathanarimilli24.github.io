# Nathan Arimilli — Portfolio Website

A fast, professional, single-page portfolio. It is **content-driven**: all the words and
projects live in three plain data files, and the page builds itself from them. There is no
build step and nothing to install. You can open it locally by double-clicking `index.html`,
and it deploys to GitHub Pages as-is.

## How it is organized

```
nathan-portfolio/
├── index.html              ← the home page
├── project.html            ← template for one project's own page (opens as project.html?id=<repo>)
├── data/
│   ├── profile.js          ← your name, about, skills, education, contact links
│   ├── experience.js       ← your internships (the Work Experience timeline)
│   ├── projects.js         ← the project CARDS on the home page
│   └── projects-detail.js  ← the deep content for each project PAGE (overview, methodology, results, takeaways, figures)
├── assets/
│   ├── css/styles.css      ← all styling and colors (dark theme)
│   ├── js/app.js           ← renders the home page (rarely edited)
│   ├── js/project-page.js  ← renders a project page (rarely edited)
│   └── img/projects/       ← <repo>.png = card thumbnail; <repo>/fig1.png… = that project's page figures
└── README.md
```

**To change content, you only edit the `data/*.js` files.** Each is just a list of entries.

## Common edits

### Add a project
1. In `data/projects.js`, copy an existing `{ ... }` block (this is the card). Fill in:
   - `id` — the GitHub repo name (also the thumbnail filename: `assets/img/projects/<id>.png`)
   - `title`, `type`, `hook` (one line), `description`, `result` (the headline number)
   - `tools` — list of technologies
   - `focus` — exactly `"Financial & Investment Analytics"` or `"Business Analytics"` (this also sets the colored labels)
   - `repo` — GitHub URL, `live` — live-app URL or `null`
2. In `data/projects-detail.js`, add a block keyed by the same `id` for the project's own page:
   `overview`, `problem`, `approach`, `methodology` (list), `results` (+ optional `results_table`),
   `takeaways` (list), and `images` (each `{ "src": "assets/img/projects/<id>/fig1.png", "caption": "…" }`).
3. Drop a 16:9 thumbnail at `assets/img/projects/<id>.png` and the page figures under `assets/img/projects/<id>/`.

### Remove a project
Delete its block from `data/projects.js` (and its entry in `data/projects-detail.js` and images).

### Reorder
Projects appear in the order they are listed in `data/projects.js`. Move a block up or down.

### Edit about / skills / links
Edit `data/profile.js`. Your email, LinkedIn, and GitHub links live here. (If you ever clear
the `linkedin` field, the LinkedIn buttons simply hide themselves.)

### Edit internships
Edit `data/experience.js`.

### Restyle
Colors and spacing are CSS variables at the top of `assets/css/styles.css` (the `:root` block).
A dark mode is included automatically (toggle in the top-right).

## Preview locally
Just double-click `index.html`. (Everything works from the file system; no server needed.)

## Publish with GitHub Pages (free)
1. In **GitHub Desktop**: File → **Add Local Repository** → choose this folder → "create a
   repository here" → write a short Summary → **Commit to main**.
2. Click **Publish repository**. Name it `nathanarimilli24.github.io` and leave
   "Keep this code private" **unchecked**.
   - Using exactly `nathanarimilli24.github.io` makes your site live at
     `https://nathanarimilli24.github.io` (your main personal URL).
   - Any other name works too; the site will live at
     `https://nathanarimilli24.github.io/<repo-name>/`.
3. On github.com, open the repo → **Settings → Pages** → set **Source: Deploy from a branch**,
   **Branch: main / (root)** → Save. Wait ~1 minute and your site is live.
4. To update later: make your edits, then in GitHub Desktop **Commit** → **Push origin**.

The `.nojekyll` file tells GitHub Pages to serve the files as-is.
