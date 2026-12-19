# Marwan Gharib | Portfolio

Personal portfolio of **Marwan Gharib**, software engineer (Flutter developer, learning machine learning).
Live at **https://marwan-gharib.github.io**.

## Features
- Light and dark mode with a toggle in the header (remembers your choice, follows the device by default)
- Fully responsive, tested at phone and desktop widths
- Scroll animations, animated network background, typed roles, counters (all respect `prefers-reduced-motion`)
- Project galleries with a swipeable lightbox
- Embedded CV, certificates and contact links
- No frameworks and no build step: plain HTML, CSS and JavaScript

## Structure
```
index.html          page content
css/style.css       styles and theme tokens
js/main.js          interactions (theme, menu, galleries, animations)
assets/img/         optimized images (WebP)
assets/docs/        CV (PDF)
404.html            not-found page
```

## Run locally
```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy
GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

## Updating content
- Text: edit `index.html`.
- Screenshots: drop WebP files into `assets/img/<project>/` and list them in the `GALLERIES` object at the top of `js/main.js`.
- CV: replace `assets/docs/Marwan-Gharib-CV.pdf`.

## License
Code is MIT. Photos, project screenshots and the CV are personal content and are not licensed for reuse.
