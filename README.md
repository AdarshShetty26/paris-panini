# Paris Panini - Website

Website for Paris Panini, 12th Main, Indiranagar, Bengaluru.
Web Development final project - Adarsh Shetty (26120078), IIM Bangalore BBA (DBE).

## Pages
- `index.html` - Home
- `menu.html` - Menu with category filter and search
- `about.html` - Founder story and timeline
- `contact.html` - Address, hours table, open/closed status, map, enquiry form, FAQ

## Folder structure
```
index.html, menu.html, about.html, contact.html
css/style.css     external stylesheet
js/script.js      all JavaScript
images/           logos (WebP), illustration, photos
```

## Built with
HTML5 (semantic tags), CSS3 (Flexbox, Grid, media queries), plain JavaScript (DOM, events). No frameworks.
Font: Google Sans (Google Fonts). Colours: Navy #283A8B, Red #E42320.

## Adding photos
Image slots are marked with dashed boxes and a label (for example "Food photo: Sophie panini").
To add a photo, save it as WebP in `images/` and replace the dashed box with an `<img>` tag, for example:
`<img src="images/sophie.webp" alt="Sophie panini">`

## Hosting (GitHub Pages)
1. Create a public repository named `paris-panini`.
2. Add file > Upload files: upload everything in this folder (index.html at the root). Commit to `main`.
3. Settings > Pages > Branch: `main`, folder `/ (root)` > Save.
4. Live at `https://<username>.github.io/paris-panini/`
