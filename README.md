# makal1ster.github.io

Personal portfolio of Bohdan Makalish — cybersecurity student at KhNUIA.

Static site: plain HTML, CSS and JavaScript, no build step, no dependencies.

## Structure

```
index.html          Welcome page
profiles.html       Profiles (HackTheBox, TryHackMe, Credly, GitHub, ORCID, Scholar)
semestr-2.html      Year 1, semester 2 — certificates
semestr-3.html      Year 2, semester 3 — badges, certificates, CTF
semestr-4.html      Year 2, semester 4 — badges, certificates, CTF
semestr-5.html      Year 3, semester 5 — badges, certificates, CTF, HackTheBox boxes
css/style.css       Styles
js/main.js          Tabs, branches, sticky header
js/i18n.js          English / Ukrainian dictionary and switcher
img/                Badges, certificates and thumbnails
```

## Features

- Bilingual (English by default, Ukrainian optional), the choice persists via `?lang=` and `localStorage`
- Pill navigation with tree branches that follow the selected pill
- Page header collapses when a pill is opened and returns on the second click
- Every certificate card links to its original PDF or verification page
- Respects `prefers-reduced-motion`

## Local preview

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Deploy

Hosted with GitHub Pages from the `main` branch. Pushing to `main` publishes the site at
https://makal1ster.github.io
