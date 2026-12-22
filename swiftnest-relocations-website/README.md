# SwiftNest Relocations website

## Files
- index.html, about.html, services.html, quote.html, contact.html: the five pages
- 404.html: shown for wrong addresses
- css/style.css: shared design. js/script.js: contact settings, menu and quote form
- assets/images/: illustrations. Add your logo as assets/logo.png (exact lowercase name)
- sitemap.xml, robots.txt: for search engines

## Preview on your computer
Unzip, then double-click index.html. For a closer match to the live site, run `python -m http.server 8000` in this folder and open http://localhost:8000. Fonts need internet.

## Upload to GitHub
1. At github.com choose New repository, name it swiftnest-relocations-website, and create it.
2. Choose "uploading an existing file".
3. Drag in the CONTENTS of this folder, so index.html is at the top level. Commit.

## Deploy on Cloudflare Pages
1. In the Cloudflare dashboard open Workers & Pages, then Create application, Pages, import a Git repository.
2. Authorise GitHub and select the repository.
3. Settings: Production branch main; Framework preset None; Build command exit 0; Build output directory / ; Root directory empty.
4. Save and Deploy. Cloudflare may suggest Workers for new projects; choose the Pages option to follow these steps.

## After the first deploy
Replace https://YOUR-DOMAIN.pages.dev in sitemap.xml and robots.txt with your real address, then commit.

## Test the live site
- Open every page from the menu on a phone and a computer.
- Submit the form empty (it should stop you), then complete it and check the WhatsApp message.
- Tap the floating WhatsApp button and the TikTok and Instagram icons.
- Visit /missing-page to see the 404 page.

## Editing
Contact links are in js/script.js, with fallback copies in each HTML file (use find and replace). The displayed phone number is typed in the HTML.
Images are original illustrations. To use photos, replace the src in the HTML, and avoid photos that suggest an owned fleet or past jobs.
