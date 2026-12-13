# RallyLedger website

A one-page marketing site for RallyLedger. Plain HTML, CSS and a little JavaScript: no build step, no external fonts or trackers.

## Contact address

The "Email us" button sends to carlo.espartero@gmail.com. To change it, search for that address in `index.html`.

## Option 1: GitHub Pages (free hosting)

1. Create a new repository on GitHub (for example `rallyledger-site`).
2. Upload everything in this folder to it (on GitHub: **Add file > Upload files**, then drag the files and the `assets` folder in).
3. In the repository: **Settings > Pages**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`, and save.
4. After a minute the site is live at `https://<your-github-name>.github.io/rallyledger-site/`.

You can point your own domain at it under **Settings > Pages > Custom domain**.

## Option 2: Portainer, from a Git repository

1. Put this folder in a Git repository (as in Option 1).
2. In Portainer: **Stacks > Add stack > Repository**, enter the repository URL, keep `docker-compose.yml` as the compose path, and deploy.
3. The site is on port **8085** of your server. To use another port, add an environment variable `SITE_PORT` in the stack.

To publish changes later, push them to the repository and use **Pull and redeploy** on the stack.

## Option 3: Portainer, without Git

1. Copy this folder to your server at `/opt/rallyledger-site`.
2. In Portainer: **Stacks > Add stack > Web editor**, paste the contents of `docker-compose.prebuilt.yml`, and deploy.

To change the site later, edit the files in `/opt/rallyledger-site` and restart the container.

## What's in here

| File | What it is |
| --- | --- |
| `index.html` | The page |
| `assets/css/site.css` | All the styling |
| `assets/js/site.js` | Toolbar, mobile menu, tabs and the scoring-steps line |
| `assets/img/` | Screenshots (taken from a made-up demo club) |
| `assets/fonts/` | Space Grotesk and Inter, served from the site itself |
| `Dockerfile`, `nginx.conf`, `docker-compose*.yml` | For running it in Docker / Portainer |
