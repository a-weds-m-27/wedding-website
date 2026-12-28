# Wedding Website

A romantic, responsive wedding invitation and guest information site, ready to publish with GitHub Pages. It uses plain HTML, CSS, and JavaScript—no build step or external dependencies.

## Personalize the site

Edit the clearly marked placeholders in the files under `site/`:

- `index.html`: names, date, ceremony details, and event schedule
- `about.html`: your story and introduction
- `events.html`: Haldi, wedding ceremony, and Sangeet dates, times, and locations
- `venue.html`: venue address, directions, and travel details
- `attire.html`: dress code and weather notes
- `registry.html`: registry links and gift preferences
- `music.html`: performance and song requests
- `rsvp.html`: RSVP deadline and contact details
- `config.js`: set `rsvpEmail` to the email address that should receive RSVPs

The RSVP form opens the guest's email app with their response filled in. GitHub Pages is static hosting, so it cannot receive form submissions on its own.

## Repository layout

```
.github/workflows/deploy.yml   GitHub Actions workflow that publishes the site
site/                          Everything that gets published
README.md                      This file (not published)
```

Keep `.github/` at the top level of the repository. GitHub only runs workflows from there.

## Preview locally

Run `python3 -m http.server --directory site 8000` and open http://localhost:8000.

## Publish with GitHub Pages

1. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
2. Push changes to `main` or run the **Deploy wedding website to GitHub Pages** workflow from the Actions tab.
3. After the workflow finishes, find the live URL in **Settings → Pages**.

The workflow publishes the contents of `site/`. Update the pages and push again to publish changes.

If you'd rather use a custom domain, add it under **Settings → Pages → Custom domain**. All links in the site are relative, so it works both at `username.github.io/repo-name/` and at a custom domain.
