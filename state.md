# Current Work State

## Last Session: 2026-06-15

## Completed Tasks
- [x] Changed website section images to use files from `website/` folder
- [x] Set website images to 16:9 aspect ratio
- [x] Set image sequence: Why Sogo Survey → SogoCX → WTTC Homepage → WTTC Article Page → Naveen Diesel → 1441 Pizzeria → Ambitious One
- [x] Added "Click here" links to all website images
- [x] Added hover overlay (white 89% opacity patch) with name + click button — Website Design section only
- [x] Updated Sogolytics section with all images from folder and subfolders (removed stale GA0x.jfif refs, added Idea_*, Fitness Carousel, Retention Carousel)
- [x] Restricted hover overlay to Website Design section only

## Pending / In Progress
- [ ] **Mobile fix for Website Design section**: On mobile (≤768px), remove white hover patch and instead show the image name + "Click here" button statically **below** each image. This requires CSS changes in `styles.css` inside the `@media (max-width: 768px)` block.

## Screenshot Evidence
- Mobile screenshot shows white overlay still visible on mobile — fix needed in CSS.

## Next Steps
1. In `styles.css`, inside `@media (max-width: 768px)`:
   - Hide `.brand-image.website-image .brand-overlay` (set `display: none`)
   - Change `.brand-image.website-image` to `overflow: visible` and add flex column layout
   - Render `.brand-name` and `.brand-btn` as static elements below the image
   - OR: restructure the overlay to be `position: static` on mobile

2. Alternative approach: In `script.js`, wrap the website image in a `.website-card` container that stacks image + overlay-info vertically on mobile via CSS.
