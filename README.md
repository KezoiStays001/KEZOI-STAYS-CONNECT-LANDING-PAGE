# Kezoi Stays Connect

Standalone static landing page, mobile-first, with highlighted Google Reviews.
Exported from the approved compact prototype (commit 5829ec64f6a4dfaf7f43032f34e8e76f30fd39a2).

## Run locally

Extract the ZIP into a new folder (for example, D:\KEZOI STAYS\KEZOI-STAYS-CONNECT).
Open PowerShell in that folder and run:

    python -m http.server 5500

Open http://localhost:5500/ in your browser. No Node.js or npm install is required.
You can also open index.html directly, but localhost is preferred for share/clipboard behavior.

## Git

Create an empty GitHub repository for this standalone page, then run in your local project folder:

    git init
    git add .
    git commit -m "Initial Kezoi Stays Connect landing page"
    git branch -M main
    git remote add origin <your-new-repository-URL>
    git push -u origin main

## VPS

This is buildless static HTML/CSS/JS. Serve the project files with Nginx, on a separate virtual host and document root for connect.kezoistays.com, after DNS/TLS and release approval. The existing combined landing page and all production services remain untouched by this export. Keep the noindex meta tag for preview; remove it only when approving a publicly indexable launch.

The Google review URL and social links are retained from the verified company source. Facebook is intentionally omitted because its official URL was not configured. All images and icons are bundled locally.
