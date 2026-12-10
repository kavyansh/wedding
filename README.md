# YashWedding

Wedding invitation website for Avantika & Yash (Haldi & Mehndi 9 Feb 2027, Vivah 10 Feb 2027). No build step: just HTML, CSS and JS.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Customize

- **Names, dates, events, venue:** `index.html`
- **Countdown target:** `CELEBRATIONS_START` in `script.js` (currently Haldi, 9 Feb 2027, 11:00 AM IST)
- **Opening envelope + music:** the page opens on an envelope cover (`#envelope-cover` in `index.html`); tapping it opens the invitation and starts `audio/wedding-music.mp3` (browsers only allow sound after a tap). The ♪ button pauses/resumes
- **Colours and fonts:** CSS variables at the top of `styles.css`
- **Photos:** the hero arch uses `images/couple-600.webp` / `couple-1000.webp` (with `couple.jpg` as fallback and link-preview image); `images/car.jpg` (small, 640px) is the blurred backdrop of the hero and events sections. Keep images small: the site is tuned to load in under ~8s on slow 3G
- **Hindi text:** the Devanagari font is loaded only for the letters on the page (`text=` in the font link in `index.html`); add any new Hindi letters there

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel, or Azure Static Web Apps.
