# Project Memory

## Overview
This project is a Graphic Designer Portfolio Website for **Shreeya Patkar** (Senior Graphic Designer). The goal is to showcase her creative works, brand collaborations, and professional journey in a modern, single-page application format.

## Tech Stack
- **HTML5**: Semantic structure.
- **CSS3**: Vanilla CSS with modern aesthetics (glassmorphism, smooth gradients, CSS variables for theming, CSS scroll snap, flexbox grids).
- **JavaScript (Vanilla)**: DOM manipulation, smooth scrolling, dynamic data fetching from JS objects, advanced lightbox navigation, horizontal carousels, mobile menu, and scroll reveal animations.

## Project Structure & Architecture
The portfolio operates out of `C:\Users\OMEN\Downloads\Sr.Graphic Design data\`.
- `index.html`: The single-page template containing sections for Hero, Brands (Collaborations), About, Professional Journey, and Contact.
- `styles.css`: The styling engine featuring a dark/light mode adaptable palette, responsive media queries, and sophisticated animations (parallax, float, reveal).
- `script.js`: Handles interactivity. Key features include dynamic loading of brand carousels, custom lightbox with next/prev navigation (both mouse and keyboard), scroll-triggered reveals, and smooth scrolling.
- `projects.js`: A JS file containing the `projectsData` array, which maps out media (images/videos) for each brand. This replaced a local `.json` file to bypass browser CORS restrictions when loading local files.

## Key Features
- **Dynamic Brand Carousels**: The Brands section dynamically renders horizontal, swipeable carousels using CSS scroll-snap. Carousels auto-hide/show navigation arrows.
- **Advanced Lightbox**: Clicking media opens a full-screen lightbox. It supports both images and videos and allows seamless next/previous navigation through a brand's gallery without closing the overlay.
- **Hero Section**: Left-aligned intro text paired with a seamlessly blended 3D avatar on the right, featuring a download CV button.
- **Professional Journey**: A custom-designed vertical timeline detailing Shreeya's past roles, companies, and achievements.
- **Navigation**: Clean top navbar with working social links (LinkedIn, Email).
