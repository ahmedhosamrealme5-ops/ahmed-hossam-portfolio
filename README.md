# Ahmed Hossam, GIS Portfolio

Static, bilingual (English / Arabic RTL) portfolio. No build step. Hosted free on GitHub Pages.

Live: https://ahmedhosamrealme5-ops.github.io/ahmed-hossam-portfolio/

## Files
- `index.html` page shell, SEO meta tags
- `css/style.css` design
- `js/data.js` **all content** (projects, skills, experience, certifications, contact details), English + Arabic
- `js/i18n.js` interface text in English and Arabic
- `js/app.js` logic (filters, search, project pages, lightbox, before/after slider, Leaflet map, language switch, contact form)
- `img/` optimized images (`name.webp` full size, `name-t.webp` thumbnail)
- `video/` project videos, `cv/Ahmed_Hossam_CV.pdf` the CV behind the Download button

## Edit content (from the GitHub website, no tools needed)
1. Open the repo, go to `js/data.js`, click the pencil icon, edit, then "Commit changes".
2. The site updates in about a minute.

### Replace the CV
Upload a new PDF to `cv/` with the same name `Ahmed_Hossam_CV.pdf` (Add file > Upload files).

### Add or change a project
In `js/data.js`, copy one block inside `projects:[ ... ]`, change `slug`, texts (`en` and `ar`), `tools`, `cover` and `gallery`.
Images: upload to `img/` as `.webp` (full size) and `-t.webp` (small thumbnail, about 800px wide). Use the file name without `.webp` in `cover`/`gallery`.
The Data & Research projects (Egypt administrative database, El-Libbeny field study) were removed at the owner's request until images are available.

### Map markers
Each project has `geo:{lat,lng}`. Markers with `approx:true` are shown as regional (dashed). Use `geo:null` to hide a project from the map.

### Social links
Set `youtube:"https://..."` in `data.js` to show a YouTube button. LinkedIn is `linkedin:`.

## Contact form
The form posts to FormSubmit (https://formsubmit.co) which forwards messages to the email in `data.js` (`formEndpoint`).
**First time only:** after the first message is submitted, FormSubmit sends an activation email to that address. Click the activation link once. After that, every message arrives in the inbox.
To change the recipient, edit `email` and `formEndpoint` in `data.js` (and activate again).

## Deploy
GitHub repo > Settings > Pages > Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`.
To run locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## Credits
Maps: Leaflet, tiles (c) OpenStreetMap contributors. Fonts: Inter, Cairo (Google Fonts).
