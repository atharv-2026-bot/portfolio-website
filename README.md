# Atharv Portfolio

A responsive personal portfolio website for Atharv, built with HTML, CSS, and vanilla JavaScript.

## Features

- Responsive portfolio sections for introduction, about, skills, projects, and contact
- Light and dark themes
- Mobile navigation menu
- Scroll progress indicator and reveal animations
- Editable portfolio content saved in the browser with `localStorage`
- Add, remove, and reset portfolio projects

## Getting Started

No build step or package installation is required.

1. Clone or download this repository.
2. Open `index.html` directly in a browser.

For a local web server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Structure

- `index.html` - Page structure and portfolio sections
- `style.css` - Layout, themes, responsive styles, and animations
- `script.js` - Rendering, editing, theme, navigation, and local storage logic
- `atharv.png` - Profile image used in the hero section

## Customization

Use the **Edit portfolio** button on the website to update personal details, skills, contact information, and projects. Changes are saved in the browser.

To change the default content or reset all saved edits, update or restore the `DEFAULT_DATA` object in `script.js`.

## Technologies

- HTML5
- CSS3
- JavaScript
- Google Fonts
