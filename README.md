# Wedding Website

A romantic, responsive wedding invitation and guest information site, ready to publish with GitHub Pages. It uses plain HTML, CSS, and JavaScript—no build step or external dependencies.

## Personalize the site

Edit the clearly marked placeholders in the files under `site/`:

- `index.html`: names, date, ceremony details, and event schedule
- `about.html`: your story and introduction
- `venue.html`: venue address, directions, and travel details
- `attire.html`: dress code and weather notes
- `registry.html`: registry links and gift preferences
- `music.html`: performance and song requests
- `rsvp.html`: RSVP deadline and contact details
- `script.js`: set `rsvpEmail` to an email address that should receive replies

The RSVP form opens the guest's email app with their response filled in. GitHub Pages is static hosting, so it cannot receive form submissions on its own.

## Publish with GitHub Pages

1. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
2. Push changes to `main` or run the **Deploy wedding website to GitHub Pages** workflow from the Actions tab.
3. After the workflow finishes, find the live URL in **Settings → Pages**.

The workflow publishes the contents of `site/`. Update the pages and push again to publish changes.
