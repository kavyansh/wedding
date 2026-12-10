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
- **Colours and fonts:** CSS variables at the top of `styles.css`
- **Photos:** `images/couple.jpg` is framed in the hero arch; `images/car.jpg` is the blurred backdrop of the hero and events sections

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel, or Azure Static Web Apps.
