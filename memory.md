# Portfolio Project Memory

## Project
- **Location:** `/Users/shreeyapatkar/Downloads/Sr.Graphic Design data 2/`
- **Type:** Static HTML/CSS/JS portfolio website

## Key Files
- `index.html` — Main entry point
- `script.js` — Dynamic rendering of brand/project grid, lightbox, carousel
- `styles.css` — All CSS styles
- `projects.js` — Project data (media arrays, titles)
- `projects.json` — Mirror of projects.js data

## Website Design Section
Images are in `website/` folder, displayed at **16:9 aspect ratio**.

### Image Order & Links
1. **Why Sogo Survey** → https://www.sogolytics.com/online-survey-maker/why-sogosurvey/
2. **SogoCX** → https://www.sogolytics.com/enterprise-cx-platform/
3. **WTTC Homepage** → `website/website.html/WTTC Website Homepage-1.html`
4. **WTTC Article Page** → `website/website.html/Article_webpage_redesign_02.html`
5. **Naveen Diesel** → https://www.behance.net/gallery/202210967/Naveen-Diesel-carcare-service-app
6. **1441 Pizzeria** → `website/website.html/1441_Pizzeria_website-1.html`
7. **Ambitious One** → `website/website.html/Ambitious One Fitness_website.html`

### Hover Overlay (Website Design section only)
- White patch at **89% opacity** fades in on hover
- Bottom-left: **image name** + **"Click here" button**
- Button: black text, blue (`var(--accent)`) outline → fills blue with white text on hover
- On mobile: overlay removed, name + button pushed **below** the image (TODO: not yet implemented in CSS)

## Sogolytics Section
Updated to include all files from `Sogolytics/` folder:
- Root-level images: Consumer Brands, Content_02, Content_07, Credit_Union (3), Idea_01 (2), Idea_02 (2), Idea_03, Star Wars Day, reminder gif (video)
- Subfolder `Fitness use Carousel/`: 01–06.jfif
- Subfolder `The Future of Customer Retention_carousel/`: Slide_01–Slide_07.jpg

## CSS Classes
- `.brand-image` — base grid item (1:1 ratio)
- `.brand-image.website-image` — 16:9 ratio, wider flex basis
- `.brand-overlay` — hover white overlay (Website Design only)
- `.brand-name` — project name shown in overlay
- `.brand-btn` — "Click here" button in overlay

## JS Logic (script.js)
- `loadBrands()` renders all brand sections dynamically
- Overlay HTML only injected when `brand.title === 'Website Design'`
- Click handler: if `data-link` attribute exists → `window.open(link, '_blank')`, else → lightbox
