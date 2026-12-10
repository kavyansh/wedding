# YashWedding

A simple static wedding website. No build step: just HTML, CSS and JS.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Customize

- **Names, dates, events, venue:** `index.html`
- **Countdown target:** `WEDDING_DATE` in `script.js`
- **Colours and fonts:** CSS variables at the top of `styles.css`
- **Photos:** add images to `images/` and set them as `background-image` on the `.photo` tiles
- **RSVP:** currently saved only to the visitor's browser (localStorage). Point the form at a service such as Formspree or Google Forms to collect responses.

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel, or Azure Static Web Apps.
